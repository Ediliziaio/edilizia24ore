import { Link } from 'react-router';
import type { Article } from '@/data/types';
import { haFoto } from '@/lib/copertine';
import { articleUrl, partiData } from '@/lib/seo';
import { DataColonna, Sponsor } from './ArticleCard';
import ArticleVisual from './ArticleVisual';

/** Elenco di una sezione: il mese fa da titoletto, a sinistra resta solo il giorno. */
export default function Elenco({ articoli }: { articoli: Article[] }) {
  const mesi: { chiave: string; nome: string; lista: Article[] }[] = [];
  for (const a of articoli) {
    const chiave = a.publishedAt.slice(0, 7);
    if (mesi[mesi.length - 1]?.chiave !== chiave) {
      const d = partiData(a.publishedAt);
      mesi.push({ chiave, nome: `${d.mese} ${d.anno}`, lista: [] });
    }
    mesi[mesi.length - 1].lista.push(a);
  }

  return (
    <div>
      {mesi.map((m) => (
        <div key={m.chiave} className="mese-blocco">
          <p className="mese">{m.nome}</p>
          {m.lista.map((a) => {
            const foto = haFoto(a);
            return (
              <article key={a.slug} className="riga" data-foto={foto ? 'si' : 'no'}>
                <DataColonna iso={a.publishedAt} sotto="settimana" />
                <div className="min-w-0">
                  <Sponsor article={a} />
                  <Link to={articleUrl(a)} className="block">
                    <h3 className="tit-m">{a.title}</h3>
                  </Link>
                  <p className="somm mt-1.5 max-sm:hidden">{a.excerpt}</p>
                </div>
                {foto && (
                  <Link to={articleUrl(a)} className="riga-foto" aria-label={`Leggi: ${a.title}`} tabIndex={-1}>
                    <ArticleVisual article={a} sizes="(min-width: 640px) 190px, 104px" className="aspect-[3/2] w-full" />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      ))}
    </div>
  );
}
