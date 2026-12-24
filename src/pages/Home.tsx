import { useMemo, type ReactNode } from 'react';
import { Link } from 'react-router';
import SeoHead from '@/components/SeoHead';
import SectionHeading from '@/components/SectionHeading';
import ArticleCard, { DataColonna } from '@/components/ArticleCard';
import { Breve, Forte, ForteCifra, Foglietto, Medio, Piccolo } from '@/components/Pezzi';
import ArticleVisual from '@/components/ArticleVisual';
import CategoryBadge from '@/components/CategoryBadge';
import AdSlot from '@/components/AdSlot';
import NewsletterBox from '@/components/NewsletterBox';
import Scadenzario from '@/components/Scadenzario';
import { cifraDelTitolo, ePagato } from '@/lib/cifre';
import { haFoto } from '@/lib/copertine';
import { articles, getByCategory } from '@/data/articles';
import {
  SITE_DESCRIPTION,
  SITE_URL,
  type Article,
  type NewsSubcategory,
} from '@/data/types';
import { absoluteUrl, articleUrl, newsSubcategoryUrl, oraIT, partiData } from '@/lib/seo';

/** Quante notizie accanto all'apertura: cinque titoli, quanto è alta la foto. */
const NEL_FLUSSO = 5;

/** Per quante ore il campo della testata ha la precedenza in apertura. */
const ORE_DI_PRECEDENZA = 48;

/** Raggruppa per mese e per giorno, mantenendo l'ordine: il mese si scrive una volta sola. */
function perMese(lista: Article[]): { mese: string; giorni: { giorno: string; articoli: Article[] }[] }[] {
  const mesi: { chiave: string; mese: string; giorni: { giorno: string; articoli: Article[] }[] }[] = [];
  for (const a of lista) {
    const giorno = a.publishedAt.slice(0, 10);
    const chiave = giorno.slice(0, 7);
    let m = mesi[mesi.length - 1];
    if (m?.chiave !== chiave) mesi.push((m = { chiave, mese: partiData(giorno).mese, giorni: [] }));
    const g = m.giorni[m.giorni.length - 1];
    if (g?.giorno === giorno) g.articoli.push(a);
    else m.giorni.push({ giorno, articoli: [a] });
  }
  return mesi;
}

/**
 * Divide una sezione in tre livelli: il pezzo forte è il più recente della
 * redazione che ha una foto (o, dove serve, una cifra nel titolo), i medi hanno
 * qualcosa da guardare, le brevi sono tutto il resto. L'ordine resta per data.
 */
function livelli(lista: Article[], quantiMedi: number, cifre = false) {
  const siVede = (a: Article) => haFoto(a) || (cifre && Boolean(cifraDelTitolo(a)));
  const forte = lista.find((a) => !ePagato(a) && siVede(a));
  const medi = lista.filter((a) => a !== forte && !ePagato(a) && siVede(a)).slice(0, quantiMedi);
  const brevi = lista.filter((a) => a !== forte && !medi.includes(a));
  return { forte, medi, brevi };
}

const HOME_TITLE = "Edilizia 24 Ore — Bonus e fisco edilizio";

export default function Home() {
  const data = useMemo(() => {
    const news = getByCategory('news');
    // Apre la notizia più fresca con una foto. Se in quelle ore c'è un pezzo di
    // Bonus & Fisco, il campo della testata, apre quello. Ogni articolo compare
    // una volta sola nella pagina.
    const conFoto = news.filter((a) => !ePagato(a) && haFoto(a));
    const ultima = conFoto[0] ?? news[0];
    const campo = conFoto.find((a) => a.subcategory === 'Bonus & Fisco');
    const ore = campo ? (Date.parse(ultima.publishedAt) - Date.parse(campo.publishedAt)) / 3_600_000 : Infinity;
    const apertura = campo && ore <= ORE_DI_PRECEDENZA ? campo : ultima;
    const altre = news.filter((a) => a !== apertura);
    const resto = altre.slice(NEL_FLUSSO);
    const di = (sub: NewsSubcategory) => resto.filter((a) => a.subcategory === sub);
    const guide = [...getByCategory('top-10'), ...getByCategory('top-5')];
    const guida = guide.find((a) => haFoto(a) && /bonus/i.test(a.title)) ?? guide[0];
    return {
      featured: news[0],
      apertura,
      flusso: perMese(altre.slice(0, NEL_FLUSSO)),
      bonus: livelli(di('Bonus & Fisco'), 3),
      normative: livelli(di('Normative'), 3),
      mercato: livelli(di('Mercato'), 3, true),
      innovazione: livelli(di('Innovazione'), 3),
      sostenibilita: livelli(di('Sostenibilità'), 3),
      guida,
      top10: getByCategory('top-10').filter((a) => a !== guida).slice(0, 5),
      top5: getByCategory('top-5').filter((a) => a !== guida).slice(0, 5),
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
            <div className="prima-titolo">
              <p className="flex flex-wrap gap-x-3">
                <time dateTime={data.apertura.publishedAt} className="quando">
                  {quando(data.apertura)}
                </time>
                <CategoryBadge category={data.apertura.category} subcategory={data.apertura.subcategory} />
              </p>
              <Link to={articleUrl(data.apertura)} className="mt-1 block">
                <h2 className="tit-nove" data-lungo={data.apertura.title.length > 72 ? 'si' : 'no'}>
                  {data.apertura.title}
                </h2>
              </Link>
            </div>
            {haFoto(data.apertura) && (
              <Link
                to={articleUrl(data.apertura)}
                className="prima-foto"
                aria-label={`Leggi: ${data.apertura.title}`}
                tabIndex={-1}
              >
                <ArticleVisual
                  article={data.apertura}
                  priority
                  sizes="(min-width: 1024px) 820px, 100vw"
                  className="aspect-[3/2] w-full sm:aspect-[2/1]"
                />
                <Foglietto article={data.apertura} />
              </Link>
            )}
            <p className="prima-somm">{data.apertura.excerpt}</p>
          </article>

          <div className="prima-scad">
            <Scadenzario forma="fascia" />
          </div>

          {/* ULTIME NOTIZIE — il mese una volta, poi i giorni e le ore */}
          <section aria-labelledby="ultime-notizie-heading" className="prima-flusso">
            <div className="flex items-baseline justify-between gap-4 pb-1">
              <h2 id="ultime-notizie-heading" className="capo-tit">
                Ultime Notizie
              </h2>
              <Link to="/categoria/news" className="collega text-[15px]">
                Tutte le news
              </Link>
            </div>
            {data.flusso.map(({ mese, giorni }) => (
              <div key={mese}>
                <p className="mese">{mese}</p>
                {giorni.map(({ giorno, articoli }) => (
                  <div key={giorno} className="giornata">
                    <DataColonna iso={giorno} sotto="settimana" />
                    <div>
                      {articoli.map((a) => (
                        <ArticleCard key={a.slug} article={a} variant="lancio" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </section>
        </div>

        <AdSlot id="leaderboard-home-top" format="leaderboard" className="my-8" />

        {/* Le sezioni: ognuna con la sua impaginazione e tre livelli di peso */}
        <Sezione sub="Bonus & Fisco">
          <div className="sz-bonus">
            {data.bonus.forte && <Forte article={data.bonus.forte} forma="sopra" h="tit-xl" />}
            <div className="medi">
              {data.bonus.medi.map((a) => (
                <Medio key={a.slug} article={a} somm />
              ))}
            </div>
          </div>
          <div className={fila(data.bonus.brevi.length)}>
            {data.bonus.brevi.filter(haFoto).map((a) => (
              <Piccolo key={a.slug} article={a} />
            ))}
            {data.bonus.brevi.filter((a) => !haFoto(a)).map((a) => (
              <Breve key={a.slug} article={a} />
            ))}
          </div>
        </Sezione>

        <Sezione sub="Normative">
          {data.normative.forte && (
            <Forte
              article={data.normative.forte}
              forma="fianco"
              h="tit-xl"
              sizes="(min-width: 1024px) 800px, 100vw"
            />
          )}
          <div className="file-3">
            {[...data.normative.medi, ...data.normative.brevi].map((a) => (
              <Medio key={a.slug} article={a} />
            ))}
          </div>
        </Sezione>

        <Sezione sub="Mercato">
          <div className="sz-mercato">
            {data.mercato.forte &&
              (haFoto(data.mercato.forte) ? (
                <Forte article={data.mercato.forte} forma="sopra" />
              ) : (
                <ForteCifra article={data.mercato.forte} />
              ))}
            <div className="medi">
              {data.mercato.medi.map((a) => (
                <Medio key={a.slug} article={a} somm />
              ))}
            </div>
          </div>
          <div className={fila(data.mercato.brevi.length)}>
            {data.mercato.brevi.map((a) => (
              <Breve key={a.slug} article={a} />
            ))}
          </div>
        </Sezione>

        <div className="sz-due">
          <div>
            <Sezione sub="Innovazione">
              {data.innovazione.forte && (
                <Forte
                  article={data.innovazione.forte}
                  forma="sopra"
                  h="tit-l !text-[30px]"
                  sizes="(min-width: 1024px) 510px, 100vw"
                />
              )}
              <div className="medi">
                {[...data.innovazione.medi, ...data.innovazione.brevi].map((a) => (
                  <Medio key={a.slug} article={a} />
                ))}
              </div>
            </Sezione>
            <AdSlot id="leaderboard-home-mid" format="leaderboard" taglio="in-article" className="mt-7" />
          </div>
          <Sezione sub="Sostenibilità">
            {data.sostenibilita.forte && <Forte article={data.sostenibilita.forte} forma="sopra" />}
            <div className="medi">
              {data.sostenibilita.medi.map((a) => (
                <Medio key={a.slug} article={a} somm />
              ))}
            </div>
            <div className="file-2">
              {data.sostenibilita.brevi.map((a) => (
                <Breve key={a.slug} article={a} />
              ))}
            </div>
          </Sezione>
        </div>

        {/* Guide e Classifiche */}
        <section aria-labelledby="guide-heading">
          <SectionHeading
            id="guide-heading"
            title="Guide e Classifiche"
            grande
            moreLink="/guide"
            moreLabel="Tutte le guide"
          />
          <div className="sz-guide">
            {data.guida && <Forte article={data.guida} forma="sopra" sizes="(min-width: 1024px) 510px, 100vw" />}
            <div>
              <h3 className="tit-m mb-2">Top 10 — Le classifiche complete</h3>
              {data.top10.map((a) => (
                <ArticleCard key={a.slug} article={a} variant="mini" />
              ))}
            </div>
            <div>
              <h3 className="tit-m mb-2">Top 5 — Le selezioni rapide</h3>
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

/** Quante colonne per le brevi: quelle che riempiono l'ultima riga. */
function fila(n: number): string {
  const colonne = [4, 5, 3].find((c) => n % c === 0) ?? 4;
  return `file-${colonne} brevi`;
}

/** «mercoledì 23 dicembre, ore 11:00» */
function quando(a: Article): string {
  const d = partiData(a.publishedAt);
  const ora = oraIT(a.publishedAt);
  return `${d.settimana} ${d.giorno} ${d.mese}${ora ? `, ore ${ora}` : ''}`;
}

function Sezione({ sub, children }: { sub: NewsSubcategory; children: ReactNode }) {
  return (
    <section aria-label={`News — ${sub}`} className="sz">
      <div className="capo">
        <h2 className="capo-tit capo-tit-l">
          <Link to={newsSubcategoryUrl(sub)} className="hover:underline" aria-label={`Vai alla sezione ${sub}`}>
            {sub}
          </Link>
        </h2>
        <Link to={newsSubcategoryUrl(sub)} className="collega">
          Tutte le news su {sub}
        </Link>
      </div>
      {children}
    </section>
  );
}
