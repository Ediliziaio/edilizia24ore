import { useMemo } from 'react';
import { Link } from 'react-router';
import SeoHead from '@/components/SeoHead';
import SectionHeading from '@/components/SectionHeading';
import ArticleCard, { DataColonna, Quando, Sponsor } from '@/components/ArticleCard';
import { haFoto } from '@/lib/copertine';
import ArticleVisual from '@/components/ArticleVisual';
import CategoryBadge from '@/components/CategoryBadge';
import AdSlot from '@/components/AdSlot';
import NewsletterBox from '@/components/NewsletterBox';
import Registro from '@/components/Registro';
import Scadenzario from '@/components/Scadenzario';
import { articles, getByCategory } from '@/data/articles';
import {
  SITE_DESCRIPTION,
  SITE_URL,
  type Article,
  type NewsSubcategory,
} from '@/data/types';
import { absoluteUrl, articleUrl, newsSubcategoryUrl } from '@/lib/seo';

const NEWS_SUBCATEGORIES: NewsSubcategory[] = [
  'Bonus & Fisco',
  'Normative',
  'Mercato',
  'Innovazione',
  'Sostenibilità',
];

/** Quante notizie nel flusso a fianco dell'apertura: bilancia l'altezza delle due colonne. */
const NEL_FLUSSO = 11;

/** Raggruppa per giorno di pubblicazione, mantenendo l'ordine. */
function perGiorno(lista: Article[]): { giorno: string; articoli: Article[] }[] {
  const giorni: { giorno: string; articoli: Article[] }[] = [];
  for (const a of lista) {
    const giorno = a.publishedAt.slice(0, 10);
    const ultimo = giorni[giorni.length - 1];
    if (ultimo?.giorno === giorno) ultimo.articoli.push(a);
    else giorni.push({ giorno, articoli: [a] });
  }
  return giorni;
}

const HOME_TITLE = "Edilizia 24 Ore — Bonus e fisco edilizio";

export default function Home() {
  const data = useMemo(() => {
    const news = getByCategory('news');
    // Apre il pezzo più recente di Bonus & Fisco, il campo della testata; sotto,
    // i tre successivi. Ogni articolo compare una volta sola nella pagina.
    const campo = news.filter((a) => a.subcategory === 'Bonus & Fisco' && !a.sponsor);
    const apertura = campo[0] ?? news[0];
    const secondi = campo.filter((a) => a !== apertura && haFoto(a)).slice(0, 3);
    const altre = news.filter((a) => a !== apertura && !secondi.includes(a));
    return {
      featured: news[0],
      apertura,
      secondi,
      flusso: perGiorno(altre.slice(0, NEL_FLUSSO)),
      resto: altre.slice(NEL_FLUSSO),
      top10: getByCategory('top-10').slice(0, 6),
      top5: getByCategory('top-5').slice(0, 6),
    };
  }, []);

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL + '/',
        name: HOME_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: 'it-IT',
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Ultime notizie di Edilizia 24 Ore',
        itemListElement: articles.slice(0, 10).map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absoluteUrl(articleUrl(a)),
          name: a.title,
        })),
      },
    ],
    [],
  );

  return (
    <>
      <SeoHead
        title={HOME_TITLE}
        description={SITE_DESCRIPTION}
        canonical={SITE_URL + '/'}
        {...(data.featured.image
          ? { ogImage: absoluteUrl(data.featured.image.src), ogImageWidth: 1200, ogImageHeight: 675 }
          : {})}
        keywords={['bonus edilizi 2026', 'detrazioni', 'conto termico', 'iva agevolata edilizia', 'crediti d\'imposta']}
        jsonLd={jsonLd}
      />

      <div className="gabbia">
        <h1 className="sr-only">
          Edilizia 24 Ore: bonus e fisco edilizio
        </h1>

        <div className="prima">
          <article className="prima-apertura">
            <p className="flex flex-wrap gap-x-3">
              <Quando article={data.apertura} />
              <CategoryBadge category={data.apertura.category} subcategory={data.apertura.subcategory} />
            </p>
            <Link to={articleUrl(data.apertura)} className="mt-1 block">
              <h2 className="tit-xl">{data.apertura.h1 ?? data.apertura.title}</h2>
            </Link>
            <p className="mt-3 text-[18px] leading-snug text-neutral-700">{data.apertura.excerpt}</p>
            {haFoto(data.apertura) && (
              <Link
                to={articleUrl(data.apertura)}
                className="mt-4 block"
                aria-label={`Leggi: ${data.apertura.title}`}
                tabIndex={-1}
              >
                <ArticleVisual
                  article={data.apertura}
                  priority
                  sizes="(min-width: 1024px) 760px, 100vw"
                  className="aspect-[16/9] w-full lg:aspect-[2/1]"
                />
              </Link>
            )}
          </article>

          <div className="prima-scad">
            <Scadenzario forma="fascia" />
          </div>

          {/* ULTIME NOTIZIE — flusso per giorno e ora */}
          <section aria-labelledby="ultime-notizie-heading" className="prima-flusso">
            <div className="flex items-baseline justify-between gap-4 pb-1">
              <h2 id="ultime-notizie-heading" className="capo-tit">
                Ultime Notizie
              </h2>
              <Link to="/categoria/news" className="collega text-[15px]">
                Tutte le news
              </Link>
            </div>
            {data.flusso.map(({ giorno, articoli }) => (
              <div key={giorno} className="giornata">
                <DataColonna iso={giorno} />
                <div>
                  {articoli.map((a) => (
                    <ArticleCard key={a.slug} article={a} variant="lancio" />
                  ))}
                </div>
              </div>
            ))}
          </section>

          <div className="prima-secondi grid gap-6 sm:grid-cols-3 lg:border-t lg:border-ink lg:pt-4">
            {data.secondi.map((a) => (
              <article key={a.slug} className="grid grid-cols-[112px_minmax(0,1fr)] gap-x-4 sm:block">
                <Link to={articleUrl(a)} aria-label={`Leggi: ${a.title}`} tabIndex={-1}>
                  <ArticleVisual
                    article={a}
                    sizes="(min-width: 640px) 240px, 112px"
                    className="aspect-[4/3] w-full sm:mb-2.5 sm:aspect-[16/9]"
                  />
                </Link>
                <div>
                  <p>
                    <Quando article={a} />
                  </p>
                  <Sponsor article={a} />
                  <Link to={articleUrl(a)} className="mt-0.5 block">
                    <h3 className="tit-s">{a.title}</h3>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <AdSlot id="leaderboard-home-top" format="leaderboard" className="my-8" />

        {/* Il resto dell'archivio notizie, sezione per sezione */}
        <section aria-label="News per categoria" className="grid gap-y-8">
          {NEWS_SUBCATEGORIES.map((sub) => {
            const lista = data.resto.filter((a) => a.subcategory === sub);
            return (
              <section key={sub} aria-label={`News — ${sub}`}>
                <div className="capo">
                  <h2 className="capo-tit">
                    <Link
                      to={newsSubcategoryUrl(sub)}
                      className="hover:underline"
                      aria-label={`Vai alla sezione ${sub}`}
                    >
                      {sub}
                    </Link>
                  </h2>
                  <Link to={newsSubcategoryUrl(sub)} className="collega">
                    Tutte le news su {sub}
                  </Link>
                </div>
                {lista.length > 0 && <Registro articoli={lista} />}
              </section>
            );
          })}
        </section>

        <AdSlot id="leaderboard-home-mid" format="leaderboard" className="my-8" />

        {/* Guide e Classifiche */}
        <section aria-labelledby="guide-heading">
          <SectionHeading
            id="guide-heading"
            title="Guide e Classifiche"
            moreLink="/guide"
            moreLabel="Tutte le guide"
          />
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
            <div>
              <h3 className="tit-m mb-3">Top 10 — Le classifiche complete</h3>
              {data.top10.map((a) => (
                <ArticleCard key={a.slug} article={a} variant="mini" />
              ))}
            </div>
            <div>
              <h3 className="tit-m mb-3">Top 5 — Le selezioni rapide</h3>
              {data.top5.map((a) => (
                <ArticleCard key={a.slug} article={a} variant="mini" />
              ))}
            </div>
          </div>
        </section>

        <div className="mt-10">
          <NewsletterBox />
        </div>
      </div>
    </>
  );
}
