import type { SectionBlock } from '@/data/types';
import { Fragment, useMemo, useState, type ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import SeoHead from '@/components/SeoHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import CategoryBadge from '@/components/CategoryBadge';
import ArticleVisual from '@/components/ArticleVisual';
import FaqAccordion from '@/components/FaqAccordion';
import AuthorBox from '@/components/AuthorBox';
import GooglePreferiti from '@/components/GooglePreferiti';
import ArticleCard from '@/components/ArticleCard';
import AdSlot from '@/components/AdSlot';
import NewsletterBox from '@/components/NewsletterBox';
import ComparisonTable from '@/components/ComparisonTable';
import Scadenzario from '@/components/Scadenzario';
import SectionHeading from '@/components/SectionHeading';
import { Cifra, Foglietto, Forte, Piccolo, Visivo, haVisivo } from '@/components/Pezzi';
import { articles, getArticleBySlug, getRelated } from '@/data/articles';
import { CATEGORY_LABELS } from '@/data/types';
import { cifraDelTitolo, ePagato } from '@/lib/cifre';
import { haFoto } from '@/lib/copertine';
import {
  absoluteUrl,
  articleParentCrumb,
  articleUrl,
  breadcrumbLd,
  extractRankedList,
  faqPageLd,
  itemListLd,
  formatDateIT,
  headingId,
  newsArticleLd,
  oraIT,
} from '@/lib/seo';

/**
 * Renders paragraph text with a tiny inline syntax:
 * - `[anchor](/internal/path)` → crawlable internal <Link>
 * - `[anchor](https://…)` → external link (rel="noopener")
 * - `[anchor](https://… "sponsored")` → paid link (rel="sponsored nofollow noopener noreferrer")
 * - `**text**` → <strong>
 */
const INLINE_RE = /\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)(?:\s+"([^"]*)")?\)|\*\*(.+?)\*\*/g;
const LINK_CLS =
  'font-medium text-ink underline decoration-1 underline-offset-[3px] hover:decoration-2';

function renderInlineLinks(text: string): ReactNode {
  INLINE_RE.lastIndex = 0;
  if (!INLINE_RE.test(text)) return text;
  INLINE_RE.lastIndex = 0;

  const parts: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(INLINE_RE)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[4] !== undefined) {
      parts.push(<strong key={key++}>{m[4]}</strong>);
    } else if (m[2].startsWith('/')) {
      parts.push(
        <Link key={key++} to={m[2]} className={LINK_CLS}>
          {m[1]}
        </Link>,
      );
    } else {
      parts.push(
        <a
          key={key++}
          href={m[2]}
          target="_blank"
          rel={m[3] === 'sponsored' ? 'sponsored nofollow noopener noreferrer' : 'noopener'}
          className={LINK_CLS}
        >
          {m[1]}
        </a>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function renderSectionBlock(b: SectionBlock, j: number): ReactNode {
  switch (b.type) {
    case 'p':
      return <p key={j}>{renderInlineLinks(b.text)}</p>;
    case 'h3':
      return <h3 key={j}>{b.text}</h3>;
    case 'list': {
      const ListTag = b.ordered ? 'ol' : 'ul';
      return (
        <ListTag key={j}>
          {b.items.map((item, k) => (
            <li key={k}>{renderInlineLinks(item)}</li>
          ))}
        </ListTag>
      );
    }
    case 'table': {
      // Sul telefono le tabelle larghe, o con frasi nelle celle, diventano schede.
      const schede = b.headers.length > 3 || b.rows.some((r) => r.slice(1).some((c) => c.length > 34));
      return (
        <div key={j} className="my-6" role="region" aria-label="Tabella">
          <table className={schede ? 'tab schede' : 'tab'}>
            <thead>
              <tr>
                {b.headers.map((h, k) => (
                  <th key={k} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, k) => (
                <tr key={k}>
                  {row.map((cell, c) => (
                    <td key={c} data-voce={c > 0 ? b.headers[c] : undefined}>
                      {renderInlineLinks(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

export default function Article() {
  const { slug = '' } = useParams();
  const article = getArticleBySlug(slug);

  const [indiceAperto, setIndiceAperto] = useState(false);
  // Un pezzo a metà lettura e tre in fondo, dalla stessa sezione. Di sponsorizzati
  // al massimo uno, in coda, e mai al posto grande.
  const { aMeta, related } = useMemo(() => {
    const vicini = article ? getRelated(article, 99).filter(haVisivo) : [];
    const [meta, ...altri] = vicini.filter((a) => !ePagato(a));
    const pagato = vicini.slice(0, 8).find((a) => ePagato(a));
    return { aMeta: meta, related: pagato ? [...altri.slice(0, 2), pagato] : altri.slice(0, 3) };
  }, [article]);
  const recenti = useMemo(
    () => articles.filter((item) => item.slug !== slug && item !== aMeta && !related.includes(item)).slice(0, 5),
    [slug, aMeta, related],
  );

  const jsonLd = useMemo(() => {
    if (!article) return [];
    const crumbs = [
      { name: 'Home', path: '/' },
      articleParentCrumb(article),
      { name: article.title, path: articleUrl(article) },
    ];
    return [
      newsArticleLd(article),
      faqPageLd(article),
      itemListLd(article),
      breadcrumbLd(crumbs),
    ].filter(Boolean) as Record<string, unknown>[];
  }, [article]);

  const rankedList = useMemo(
    () => (article && (article.category === 'top-10' || article.category === 'top-5') ? extractRankedList(article) : []),
    [article],
  );

  if (!article) return <Navigate to="/404" replace />;

  const h1 = article.h1 ?? article.title;
  // In testa una foto vera; le copertine disegnate vanno dentro il testo, dove si leggono.
  const foto = haFoto(article);
  const cifra = !foto && cifraDelTitolo(article);
  const meta = article.sections.length > 6 ? 3 : 2;
  const crumbs = [
    { name: 'Home', path: '/' },
    articleParentCrumb(article),
    { name: article.title, path: articleUrl(article) },
  ];

  return (
    <>
      <SeoHead
        title={article.seoTitle ?? article.title}
        description={article.seoDescription ?? article.excerpt}
        canonical={absoluteUrl(articleUrl(article))}
        ogType="article"
        {...(article.image
          ? {
              ogImage: absoluteUrl(article.image.ogSrc ?? article.image.src),
              ogImageWidth: article.image.ogWidth ?? 1200,
              ogImageHeight: article.image.ogHeight ?? 675,
            }
          : {})}
        keywords={article.keywords}
        publishedTime={article.publishedAt}
        modifiedTime={article.updatedAt}
        author={article.author.name}
        section={CATEGORY_LABELS[article.category]}
        jsonLd={jsonLd}
      />

      <div className="gabbia pb-4 pt-4">
        <Breadcrumbs crumbs={crumbs} />

        <article itemScope itemType="https://schema.org/NewsArticle" className="art">
          <header className="art-testa">
            <p className="flex flex-wrap items-baseline gap-x-3">
              <span className="quando">
                Pubblicato il{' '}
                <time dateTime={article.publishedAt} itemProp="datePublished">
                  {formatDateIT(article.publishedAt)}
                </time>
                {oraIT(article.publishedAt) && `, ore ${oraIT(article.publishedAt)}`}
              </span>
              <CategoryBadge category={article.category} subcategory={article.subcategory} />
            </p>
            {article.sponsor && (
              <p className="sponsor mt-1 text-[15px]" role="note">
                Contenuto sponsorizzato · {article.sponsor}
              </p>
            )}
            <h1 itemProp="headline" className="tit-art mt-1.5">
              {h1}
            </h1>
          </header>

          <div className="art-apre" data-apre={foto ? 'foto' : cifra ? 'cifra' : 'testo'}>
            {foto && (
              <figure className="art-foto">
                <div className="relative">
                  <ArticleVisual
                    article={article}
                    priority
                    sizes="(min-width: 1024px) 860px, 100vw"
                    className="aspect-[16/9] w-full"
                  />
                  <Foglietto article={article} />
                </div>
                {article.image?.caption && <figcaption className="nota mt-2">{article.image.caption}</figcaption>}
              </figure>
            )}
            {cifra && (
              <div className="rosso art-cifra">
                <Cifra article={article} />
              </div>
            )}
            <div className="art-somm">
              {/* "In breve" answer-first box (AEO/GEO pattern) */}
              <div className="in-breve" role="note" aria-label="Risposta in breve">
                <p className="in-breve-tit">In breve</p>
                <p itemProp="description">{article.excerpt}</p>
              </div>
              <div className="art-firma">
                <p className="nota">
                  <span className="block">
                    Di{' '}
                    <strong className="text-ink" itemProp="author">
                      {article.author.name}
                    </strong>
                    {article.author.role ? `, ${article.author.role}` : ''}
                  </span>
                  <span className="block">
                    Aggiornato il{' '}
                    <time dateTime={article.updatedAt} itemProp="dateModified">
                      {formatDateIT(article.updatedAt)}
                    </time>
                    , {article.readingTime} min di lettura
                  </span>
                </p>
                <GooglePreferiti />
              </div>
            </div>
          </div>

          {/* Table of contents */}
          <nav aria-label="Indice dell'articolo" className="art-indice">
            <div>
              <p className="art-indice-tit">
                <span>Indice dei contenuti</span>
                <button
                  type="button"
                  aria-expanded={indiceAperto}
                  aria-controls="indice-voci"
                  onClick={() => setIndiceAperto((v) => !v)}
                >
                  {indiceAperto ? 'Chiudi' : `Apri (${article.sections.length + 1})`}
                </button>
              </p>
              <ol id="indice-voci" data-aperto={indiceAperto ? 'si' : 'no'}>
                {article.sections.map((s, i) => (
                  <li key={i}>
                    <a href={`#${headingId(s.heading, i)}`}>{s.heading}</a>
                  </li>
                ))}
                <li>
                  <a href="#faq-heading-anchor">Domande frequenti</a>
                </li>
              </ol>
            </div>
          </nav>

          <div className="art-corpo">
            {/* Ranked list early in the page for Top-N articles (GEO: listicle extraction) */}
            {rankedList.length > 0 && (
              <section aria-labelledby="classifica-heading" className="mb-9">
                <h2 id="classifica-heading" className="tit-l">
                  La classifica in sintesi
                </h2>
                <ol className="mt-3 border-b border-neutral-300">
                  {rankedList.map((item, i) => (
                    <li key={i} className="flex gap-3 border-t border-neutral-300 py-2 text-[17px] leading-snug">
                      <span aria-hidden="true" className="w-6 shrink-0 font-bold tabular-nums">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Editorial comparison table for Top-N articles (table rich snippets) */}
            {article.table && (
              <section aria-labelledby="tabella-confronto-heading" className="mb-9">
                <h2 id="tabella-confronto-heading" className="tit-l">
                  La tabella comparativa
                </h2>
                <p className="somm mt-2">
                  Per confrontare a colpo d&apos;occhio i protagonisti della classifica, ecco la
                  tabella riepilogativa della redazione con prezzi indicativi, punti di forza e
                  destinazione d&apos;uso ideale di ciascuna voce selezionata.
                </p>
                <ComparisonTable table={article.table} className="mt-4" />
              </section>
            )}

            {/* Body sections with in-article ads after 2nd and 5th section */}
            <div data-editorial-body className="article-body" itemProp="articleBody">
              {article.intro?.map((p, j) => (
                <p key={`intro-${j}`}>{renderInlineLinks(p)}</p>
              ))}
              {article.sections.map((s, i) => (
                <Fragment key={i}>
                <section aria-labelledby={headingId(s.heading, i)} className="mt-9 first:mt-0">
                  <h2 id={headingId(s.heading, i)}>{s.heading}</h2>
                  {s.blocks
                    ? s.blocks.map(renderSectionBlock)
                    : s.paragraphs.map((p, j) => <p key={j}>{renderInlineLinks(p)}</p>)}
                  {(i === 1 || i === 4) && (
                    <AdSlot id={`in-article-${i === 1 ? '1' : '2'}-${article.slug}`} format="in-article" className="my-8" />
                  )}
                </section>
                {i === 0 && !foto && article.image && (
                  <figure className="my-8">
                    <ArticleVisual article={article} sizes="(min-width: 1024px) 640px, 100vw" className="w-full" />
                    {article.image.caption && <figcaption className="nota mt-2">{article.image.caption}</figcaption>}
                  </figure>
                )}
                {i === meta && aMeta && (
                  <aside className="leggi-anche" aria-label="Leggi anche">
                    <Link to={articleUrl(aMeta)}>
                      <Visivo article={aMeta} sizes="200px" className="aspect-[3/2]" />
                      <span className="block">
                        <span className="quando block">Leggi anche</span>
                        <span className="tit-m block">{aMeta.title}</span>
                      </span>
                    </Link>
                  </aside>
                )}
                </Fragment>
              ))}
            </div>

            {article.slug === 'preventivo-lavori-prezzo-ipotesi-bonus' && (
              <aside className="testo mt-9 border-b border-t-[3px] border-ink pb-5 pt-3" aria-labelledby="esempio-operativo">
                <h2 id="esempio-operativo">Come separare il prezzo dei lavori dal risparmio ipotizzato</h2>
                <p>Supponiamo che l’offerta A riporti 18.000 € di lavori e metta in evidenza 12.000 € dopo un recupero ipotetico. L’offerta B indica 16.500 € per lo stesso perimetro, senza simulazioni. A parità di imposte, il primo contratto costa 1.500 € in più.</p>
                <p>Chiedi due prospetti separati. Nel primo annota acconto, pagamenti intermedi, saldo ed esclusioni. Nel secondo fai indicare chi ha calcolato l’eventuale beneficio e su quali presupposti. Usa il primo per pianificare i pagamenti.</p>
                <p>
                  <a className="collega" href="/guide">Consulta le altre guide ai lavori</a>
                </p>
              </aside>
            )}
            <span id="faq-heading-anchor" aria-hidden="true" className="block scroll-mt-16" />
            <FaqAccordion faq={article.faq} />

            <AuthorBox name={article.author.name} />
          </div>

          {/* Colonna laterale: ogni riquadro segue la lettura nella sua parte di pagina */}
          <aside aria-label="Pubblicità, articoli recenti e scadenzario" className="lato">
            <div className="order-last lg:order-none">
              <AdSlot id={`sidebar-article-${article.slug}`} format="sidebar" className="lato-segue" />
            </div>
            <div>
              <section aria-labelledby="piu-letti-heading" className="lato-segue border-t-[3px] border-ink">
                <h2 id="piu-letti-heading" className="capo-tit py-2">
                  Appena pubblicati
                </h2>
                {recenti.map((a) => (
                  <ArticleCard key={a.slug} article={a} variant="compact" />
                ))}
              </section>
            </div>
            <div>
              <div className="lato-segue">
                <Scadenzario forma="colonna" />
              </div>
            </div>
          </aside>
        </article>

        {/* Related articles */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-10">
            <SectionHeading id="related-heading" title="Articoli correlati" />
            <div className="sz-fine">
              <Forte article={related[0]} forma="dentro" sizes="(min-width: 1024px) 420px, 100vw" />
              {related.slice(1).map((a) => (
                <Piccolo key={a.slug} article={a} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <NewsletterBox />
        </div>
      </div>
    </>
  );
}
