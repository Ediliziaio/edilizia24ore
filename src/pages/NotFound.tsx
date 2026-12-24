import { Link } from 'react-router';
import SeoHead from '@/components/SeoHead';
import ArticleCard from '@/components/ArticleCard';
import { articles } from '@/data/articles';
import { SITE_URL } from '@/data/types';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Pagina non trovata (404)"
        description="La pagina che stai cercando non esiste o è stata spostata. Torna alla home di Edilizia 24 Ore per le ultime notizie su edilizia e costruzioni."
        canonical={`${SITE_URL}/404`}
        robots="noindex, follow"
      />
      <div className="gabbia grid gap-x-12 gap-y-6 pb-10 pt-8 lg:grid-cols-2">
        <div>
          <p className="quando text-[18px]" aria-hidden="true">
            Errore 404
          </p>
          <h1 className="tit-pagina mt-1">Pagina non trovata</h1>
          <p className="somm mt-3 max-w-prose">
            L'indirizzo che hai cercato non corrisponde a nessun articolo o pagina di Edilizia 24 Ore.
            Potrebbe essere stato spostato o rimosso.
          </p>
          <nav aria-label="Collegamenti utili" className="mt-5 flex flex-wrap gap-3">
            <Link to="/" className="bottone">
              Torna alla home
            </Link>
            <Link to="/categoria/news" className="bottone">
              Ultime news
            </Link>
          </nav>
        </div>
        <section aria-labelledby="ultime-404" className="border-t-[3px] border-ink">
          <h2 id="ultime-404" className="capo-tit py-2">
            Appena pubblicati
          </h2>
          {articles.slice(0, 5).map((a) => (
            <ArticleCard key={a.slug} article={a} variant="compact" />
          ))}
        </section>
      </div>
    </>
  );
}
