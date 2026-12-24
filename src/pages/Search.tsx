import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import SeoHead from '@/components/SeoHead';
import SearchBox from '@/components/SearchBox';
import ArticleCard from '@/components/ArticleCard';
import Voci from '@/components/Voci';
import { articles } from '@/data/articles';
import { SITE_URL, type Article } from '@/data/types';
import { tags, tagUrl } from '@/lib/tags';

const SEZIONI = [
  { to: '/categoria/bonus-fisco', label: 'Bonus & Fisco' },
  { to: '/categoria/normative', label: 'Normative' },
  { to: '/categoria/mercato', label: 'Mercato' },
  { to: '/categoria/innovazione', label: 'Innovazione' },
  { to: '/categoria/sostenibilita', label: 'Sostenibilità' },
  { to: '/guide', label: 'Guide e classifiche' },
];

/** Accent-insensitive lowercase folding for search matching. */
function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/**
 * Instant client-side search across all articles.
 * Every query term must match somewhere (AND); ranking prefers title hits,
 * then keywords, then excerpt/subcategory.
 */
export function searchArticles(query: string): Article[] {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const scored: { article: Article; score: number }[] = [];
  for (const article of articles) {
    const title = fold(article.title);
    const keywords = fold(article.keywords.join(' '));
    const excerpt = fold(article.excerpt);
    const subcategory = fold(article.subcategory ?? '');
    let score = 0;
    let matched = true;
    for (const term of terms) {
      if (title.includes(term)) score += 3;
      else if (keywords.includes(term)) score += 2;
      else if (excerpt.includes(term) || subcategory.includes(term)) score += 1;
      else {
        matched = false;
        break;
      }
    }
    if (matched) scored.push({ article, score });
  }
  return scored.sort((a, b) => b.score - a.score).map((s) => s.article);
}

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const trimmed = query.trim();

  const results = useMemo(() => searchArticles(trimmed), [trimmed]);

  // Instant search: typing updates the ?q= URL param (replace: no history spam,
  // URL stays shareable at every keystroke).
  const handleQueryChange = (next: string) => {
    setSearchParams(next.trim() ? { q: next } : {}, { replace: true });
  };

  return (
    <>
      <SeoHead
        title="Cerca"
        description="Cerca tra le news, le guide e le classifiche di Edilizia 24 Ore: bonus edilizi, normative, mercato immobiliare, innovazione e sostenibilità."
        canonical={`${SITE_URL}/cerca`}
        robots="noindex, follow"
      />

      <div className="gabbia pb-6 pt-6">
        <header className="mb-6 grid gap-x-12 gap-y-4 lg:grid-cols-2 lg:items-end">
          <div>
            <h1 className="tit-pagina">Cerca nel sito</h1>
            <p className="somm mt-2">
              Cerca per titolo, argomento o parola chiave tra tutti gli articoli di Edilizia 24 Ore.
            </p>
          </div>
          <SearchBox
            id="search-page-input"
            size="lg"
            autoFocus
            value={query}
            onValueChange={handleQueryChange}
          />
        </header>

        {trimmed ? (
          <section aria-label="Risultati di ricerca">
            <p role="status" className="border-t-[3px] border-ink py-3 text-[17px]">
              {results.length === 0 ? (
                <>
                  Nessun risultato per <strong>«{trimmed}»</strong>
                </>
              ) : (
                <>
                  <strong>
                    {results.length} {results.length === 1 ? 'risultato' : 'risultati'}
                  </strong>{' '}
                  per <strong>«{trimmed}»</strong>
                </>
              )}
            </p>

            {results.length > 0 ? (
              <div className="due">
                {results.map((a) => (
                  <ArticleCard key={a.slug} article={a} variant="horizontal" conSezione />
                ))}
              </div>
            ) : (
              <div className="border-t border-neutral-300 pt-4">
                <h2 className="tit-m">Nessun risultato</h2>
                <p className="somm mt-1 max-w-prose">
                  Prova con parole più generiche (es. «bonus», «fotovoltaico», «cappotto
                  termico») oppure esplora le sezioni.
                </p>
                <Voci etichetta="Sezioni" voci={SEZIONI} />
              </div>
            )}
          </section>
        ) : (
          <section aria-label="Suggerimenti di ricerca" className="grid gap-x-12 gap-y-6 lg:grid-cols-[2fr_1fr]">
            <div className="border-t-[3px] border-ink pt-2">
              <h2 className="capo-tit">Argomenti</h2>
              <Voci
                etichetta="Argomenti"
                voci={tags.map((t) => ({ to: tagUrl(t), label: t.label, conta: t.count }))}
              />
            </div>
            <div className="border-t-[3px] border-ink pt-2">
              <h2 className="capo-tit">Sezioni</h2>
              <Voci etichetta="Sezioni" voci={SEZIONI} />
            </div>
          </section>
        )}
      </div>
    </>
  );
}
