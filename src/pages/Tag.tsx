import { useMemo } from 'react';
import { useParams } from 'react-router';
import SeoHead from '@/components/SeoHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleCard from '@/components/ArticleCard';
import Voci from '@/components/Voci';
import {
  getArticlesByTag,
  getRelatedTags,
  getTagBySlug,
  isTagIndexable,
  tags,
  tagUrl,
} from '@/lib/tags';
import { absoluteUrl, articleUrl, breadcrumbLd } from '@/lib/seo';

const CATEGORY_LINKS = [
  { to: '/categoria/news', label: 'News' },
  { to: '/categoria/bonus-fisco', label: 'Bonus & Fisco' },
  { to: '/categoria/normative', label: 'Normative' },
  { to: '/categoria/mercato', label: 'Mercato' },
  { to: '/categoria/innovazione', label: 'Innovazione' },
  { to: '/categoria/sostenibilita', label: 'Sostenibilità' },
  { to: '/guide', label: 'Guide' },
];

export default function Tag() {
  const { tag = '' } = useParams();
  const info = getTagBySlug(tag);

  if (!info) return <UnknownTag slug={tag} />;
  return <TagPage slug={tag} />;
}

/* ------------------------------------------------------------------ */
/* Known tag                                                           */
/* ------------------------------------------------------------------ */

function TagPage({ slug }: { slug: string }) {
  const info = getTagBySlug(slug)!;
  const list = useMemo(() => getArticlesByTag(slug), [slug]);
  const related = useMemo(() => getRelatedTags(slug), [slug]);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Tag', path: '/cerca' },
    { name: info.label, path: tagUrl(info) },
  ];

  const intro = `${list.length} ${
    list.length === 1 ? 'articolo' : 'articoli'
  } su ${info.label}: news, guide e classifiche aggiornate dalla redazione di Edilizia 24 Ore.`;

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `Tag: ${info.label}`,
        description: intro,
        url: absoluteUrl(tagUrl(info)),
        inLanguage: 'it-IT',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: list.map((a, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absoluteUrl(articleUrl(a)),
            name: a.title,
          })),
        },
      },
      breadcrumbLd(crumbs),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [info.slug, info.label, intro, list],
  );

  return (
    <>
      <SeoHead
        title={`Tag: ${info.label}`}
        description={`Tutti gli articoli di Edilizia 24 Ore sul tema "${info.label}": news, guide pratiche e classifiche aggiornate per professionisti e privati.`}
        canonical={absoluteUrl(tagUrl(info))}
        keywords={[info.key, 'edilizia', 'costruzioni']}
        // Thin archives (< 3 articles) duplicate the category page: keep them
        // crawlable for link discovery, out of the index.
        robots={
          isTagIndexable(info)
            ? 'index, follow, max-image-preview:large, max-snippet:-1'
            : 'noindex, follow'
        }
        jsonLd={jsonLd}
      />

      <div className="gabbia pb-6 pt-4">
        <Breadcrumbs crumbs={crumbs} />

        <header className="mb-5">
          <h1 className="tit-pagina">{info.label}</h1>
          <p className="somm mt-1">{intro}</p>
        </header>

        <div className="due border-t-[3px] border-ink">
          {list.map((a) => (
            <ArticleCard key={a.slug} article={a} variant="horizontal" conSezione />
          ))}
        </div>

        {related.length > 0 && (
          <section aria-labelledby="tag-correlati" className="mt-6 border-t-[3px] border-ink pt-2">
            <h2 id="tag-correlati" className="capo-tit">
              Tag correlati
            </h2>
            <Voci
              etichetta="Tag correlati"
              voci={related.map((t) => ({ to: tagUrl(t), label: t.label, conta: t.count }))}
            />
          </section>
        )}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Unknown / empty tag — friendly empty state, not a hard 404          */
/* ------------------------------------------------------------------ */

function UnknownTag({ slug }: { slug: string }) {
  return (
    <>
      <SeoHead
        title="Tag non trovato"
        description="Il tag cercato non esiste o non è più disponibile. Esplora i tag e le categorie di Edilizia 24 Ore."
        canonical={absoluteUrl(`/tag/${slug}`)}
        robots="noindex, follow"
      />

      <div className="gabbia pb-6 pt-8">
        <h1 className="tit-pagina">Tag non trovato</h1>
        <p className="somm mt-2 max-w-prose">
          Il tag <strong className="text-ink">«{slug}»</strong> non corrisponde a nessun
          argomento del portale. Ecco i tag e le sezioni principali per continuare la
          lettura.
        </p>
        <div className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-[2fr_1fr]">
          {tags.length > 0 && (
            <div className="border-t-[3px] border-ink pt-2">
              <Voci
                etichetta="Tutti i tag"
                voci={tags.map((t) => ({ to: tagUrl(t), label: t.label, conta: t.count }))}
              />
            </div>
          )}
          <div className="border-t-[3px] border-ink pt-2">
            <Voci etichetta="Categorie principali" voci={CATEGORY_LINKS} />
          </div>
        </div>
      </div>
    </>
  );
}
