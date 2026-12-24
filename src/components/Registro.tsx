import { Link } from 'react-router';
import type { Article } from '@/data/types';
import { articleUrl } from '@/lib/seo';
import { haFoto } from '@/lib/copertine';
import { Quando, Sponsor } from './ArticleCard';
import ArticleVisual from './ArticleVisual';

/**
 * Elenco di una sezione su tre colonne, senza caselle vuote: se gli articoli non
 * sono multipli di tre, il primo si allarga e prende il posto che avanza.
 */
export default function Registro({ articoli: lista }: { articoli: Article[] }) {
  const resto = lista.length % 3;
  // Il posto largo va al pezzo più recente della redazione che ha una foto:
  // mai a un contenuto sponsorizzato. Gli altri restano in ordine di data.
  const testa = resto ? (lista.find((a) => !a.sponsor && haFoto(a)) ?? lista[0]) : undefined;
  const articoli = testa ? [testa, ...lista.filter((a) => a !== testa)] : lista;
  const largo = resto === 1 ? 'largo-3' : resto === 2 ? 'largo-2' : '';
  const primaRiga = resto === 0 ? 3 : resto;
  // Con la prima riga piena le foto ci sono solo se le hanno tutti e tre.
  const fotoInRiga = resto === 0 && articoli.slice(0, 3).every(haFoto);

  return (
    <div className="registro" data-riga1={primaRiga}>
      {articoli.map((a, i) => {
        const capo = a === testa;
        const url = articleUrl(a);
        if (capo) {
          return (
            <article key={a.slug} className={largo}>
              <div className={haFoto(a) ? 'registro-capo' : ''}>
                {haFoto(a) && (
                  <Link to={url} aria-label={`Leggi: ${a.title}`} tabIndex={-1}>
                    <ArticleVisual article={a} sizes="(min-width: 768px) 480px, 100vw" className="aspect-[16/9] w-full" />
                  </Link>
                )}
                <div>
                  <p>
                    <Quando article={a} />
                  </p>
                  <Sponsor article={a} />
                  <Link to={url} className="mt-0.5 block">
                    <h3 className="tit-l">{a.title}</h3>
                  </Link>
                  <p className="somm mt-2">{a.excerpt}</p>
                </div>
              </div>
            </article>
          );
        }
        return (
          <article key={a.slug}>
            {fotoInRiga && i < 3 && (
              <Link to={url} className="mb-2.5 block" aria-label={`Leggi: ${a.title}`} tabIndex={-1}>
                <ArticleVisual article={a} className="aspect-[16/9] w-full" />
              </Link>
            )}
            <p>
              <Quando article={a} />
            </p>
            <Sponsor article={a} />
            <Link to={url} className="mt-0.5 block">
              <h3 className="tit-s">{a.title}</h3>
            </Link>
            {testa && i < primaRiga && <p className="somm mt-1.5">{a.excerpt}</p>}
          </article>
        );
      })}
    </div>
  );
}
