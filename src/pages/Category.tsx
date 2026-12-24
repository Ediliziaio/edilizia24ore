import { useMemo } from 'react';
import { Navigate, useParams } from 'react-router';
import SeoHead from '@/components/SeoHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionHeading from '@/components/SectionHeading';
import AdSlot from '@/components/AdSlot';
import GuideHub from '@/components/GuideHub';
import TestataSezione from '@/components/TestataSezione';
import Elenco from '@/components/Elenco';
import { Forte, ForteCifra, Medio, Piccolo } from '@/components/Pezzi';
import Scadenzario from '@/components/Scadenzario';
import { getByCategory } from '@/data/articles';
import {
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  NEWS_SUBCATEGORY_BY_SLUG,
  NEWS_SUBCATEGORY_DESCRIPTIONS,
  NEWS_SUBCATEGORY_H1,
  NEWS_SUBCATEGORY_SLUGS,
  type NewsSubcategory,
  type NewsSubcategorySlug,
} from '@/data/types';
import type { Article } from '@/data/types';
import { cifraDelTitolo, ePagato } from '@/lib/cifre';
import { haFoto } from '@/lib/copertine';
import { absoluteUrl, articleUrl, breadcrumbLd, newsSubcategoryUrl } from '@/lib/seo';

const NEWS_H1 = "News: tutte le notizie dall'edilizia italiana";

const NEWS_SUBCATEGORIES: NewsSubcategory[] = [
  'Bonus & Fisco',
  'Normative',
  'Mercato',
  'Innovazione',
  'Sostenibilità',
];

/** Il pezzo forte è il più recente della redazione con una foto o una cifra nel titolo. */
function capofila(lista: Article[]): Article | undefined {
  return lista.find((a) => !ePagato(a) && (haFoto(a) || cifraDelTitolo(a)));
}

export default function Category() {
  const { category = '' } = useParams();

  // Legacy Top 10 / Top 5 category URLs keep working: render the Guide hub there
  // (canonical points to /guide).
  if (category === 'top-10' || category === 'top-5') return <GuideHub />;

  if (category === 'news') return <AllNews />;

  if ((NEWS_SUBCATEGORY_SLUGS as string[]).includes(category)) {
    return <NewsSubcategoryPage slug={category as NewsSubcategorySlug} />;
  }

  return <Navigate to="/404" replace />;
}

/* ------------------------------------------------------------------ */
/* /categoria/news — all news, grouped by subcategory                  */
/* ------------------------------------------------------------------ */

function AllNews() {
  const list = useMemo(() => getByCategory('news'), []);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: CATEGORY_LABELS.news, path: '/categoria/news' },
  ];

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: NEWS_H1,
        description: CATEGORY_DESCRIPTIONS.news,
        url: absoluteUrl('/categoria/news'),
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
    [list],
  );

  return (
    <>
      <SeoHead
        title={`${NEWS_H1} | Edilizia 24 Ore`}
        description={CATEGORY_DESCRIPTIONS.news.slice(0, 158)}
        canonical={absoluteUrl('/categoria/news')}
        keywords={['news edilizia', 'notizie costruzioni', 'bonus edilizi', 'normative edilizia 2026']}
        jsonLd={jsonLd}
      />

      <div className="gabbia pb-4 pt-4">
        <Breadcrumbs crumbs={crumbs} />

        <TestataSezione
          titolo={NEWS_H1}
          descrizione={CATEGORY_DESCRIPTIONS.news}
          conteggio={
            <>
              {list.length} {list.length === 1 ? 'articolo pubblicato' : 'articoli pubblicati'}
            </>
          }
        >

        <div className="con-lato">
          <div>
            {NEWS_SUBCATEGORIES.map((sub, i) => {
              const subList = list.filter((a) => a.subcategory === sub);
              if (!subList.length) return null;
              const forte = subList.find((a) => !ePagato(a) && haFoto(a));
              return (
                <section key={sub} aria-labelledby={`news-sub-${newsSubcategoryUrl(sub).split('/').pop()}`} className="mb-9">
                  <SectionHeading
                    id={`news-sub-${newsSubcategoryUrl(sub).split('/').pop()}`}
                    title={sub}
                    as="h2"
                    moreLink={newsSubcategoryUrl(sub)}
                    moreLabel={`Tutte le news su ${sub}`}
                  />
                  {forte && <Forte article={forte} forma="dentro" sizes="(min-width: 1024px) 460px, 100vw" />}
                  <div className="file-2">
                    {subList.filter((a) => a !== forte).map((a) => (
                      <Medio key={a.slug} article={a} />
                    ))}
                  </div>
                  {i === 0 && (
                    <AdSlot id="leaderboard-category-news" format="leaderboard" className="mt-6" />
                  )}
                </section>
              );
            })}
          </div>

          <aside aria-label="Contenuti correlati e pubblicità" className="lato">
            <div>
              <AdSlot id="sidebar-category-news" format="sidebar" />
            </div>
            <div>
              <div className="lato-segue">
                <Scadenzario forma="colonna" />
              </div>
            </div>
          </aside>
        </div>
        </TestataSezione>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* /categoria/<subcategory-slug> — one thematic news section           */
/* ------------------------------------------------------------------ */

function NewsSubcategoryPage({ slug }: { slug: NewsSubcategorySlug }) {
  const sub = NEWS_SUBCATEGORY_BY_SLUG[slug];
  const h1 = NEWS_SUBCATEGORY_H1[slug];
  const description = NEWS_SUBCATEGORY_DESCRIPTIONS[slug];

  const list = useMemo(
    () => getByCategory('news').filter((a) => a.subcategory === sub),
    [sub],
  );
  const breve = list.length < 11;
  const forte = capofila(list);
  const medi = list.filter((a) => a !== forte && !ePagato(a) && haFoto(a)).slice(0, 2);
  const righe = list.filter((a) => a !== forte && !medi.includes(a));
  const altre = useMemo(
    () => getByCategory('news').filter((a) => a.subcategory !== sub && haFoto(a)).slice(0, list.length < 6 ? 9 : 6),
    [sub, list],
  );

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: CATEGORY_LABELS.news, path: '/categoria/news' },
    { name: sub, path: `/categoria/${slug}` },
  ];

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: h1,
        description,
        url: absoluteUrl(`/categoria/${slug}`),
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
    [h1, description, slug, list],
  );

  return (
    <>
      <SeoHead
        title={h1}
        description={description.slice(0, 158)}
        canonical={absoluteUrl(`/categoria/${slug}`)}
        keywords={[`${sub} edilizia`, 'news edilizia', 'costruzioni 2026']}
        jsonLd={jsonLd}
      />

      <div className="gabbia pb-4 pt-4">
        <Breadcrumbs crumbs={crumbs} />

        <TestataSezione
          titolo={h1}
          descrizione={description}
          conteggio={
            <>
              {list.length} {list.length === 1 ? 'articolo pubblicato' : 'articoli pubblicati'}
            </>
          }
        >

        <div className="con-lato">
          <div>
            {forte && (
              <div className="border-t-[3px] border-ink pt-4">
                {haFoto(forte) ? (
                  <Forte article={forte} forma="sopra" h="tit-xl" sizes="(min-width: 1024px) 930px, 100vw" />
                ) : (
                  <ForteCifra article={forte} />
                )}
              </div>
            )}
            {medi.length > 0 && (
              <div className="file-2 file-foto">
                {medi.map((a) => (
                  <Piccolo key={a.slug} article={a} somm />
                ))}
              </div>
            )}
            {/* La striscia sta due righe più giù: mai nello stesso schermo del riquadro a lato. */}
            <div className="mt-6">
              <Elenco articoli={righe.slice(0, 2)} />
            </div>
            <AdSlot id={`leaderboard-category-${slug}`} format="leaderboard" className="my-7" />
            <Elenco articoli={righe.slice(2)} />
            {/* Sezioni con pochi pezzi: si prosegue con le altre, senza colonne vuote. */}
            {breve && (
              <section aria-labelledby="altre-sezioni-heading" className="mt-6">
                <SectionHeading
                  id="altre-sezioni-heading"
                  title="Dalle altre sezioni"
                  moreLink="/categoria/news"
                  moreLabel="Tutte le news"
                />
                <div className="file-3 file-foto">
                  {altre.map((a) => (
                    <Piccolo key={a.slug} article={a} />
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside aria-label="Contenuti correlati e pubblicità" className="lato">
            <div>
              <AdSlot id={`sidebar-category-${slug}`} format="sidebar" />
            </div>
            <div>
              <div className="lato-segue">
                <Scadenzario forma="colonna" />
              </div>
            </div>
          </aside>
        </div>
        </TestataSezione>
      </div>
    </>
  );
}
