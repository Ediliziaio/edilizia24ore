import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import type { Article } from '@/data/types';
import { prossimeScadenze } from '@/data/scadenze';
import { useOggi } from '@/hooks/use-oggi';
import { cifraDelTitolo, larghezzaCifra } from '@/lib/cifre';
import { haFoto } from '@/lib/copertine';
import { articleUrl, partiData } from '@/lib/seo';
import { Quando, Sponsor } from './ArticleCard';
import ArticleVisual from './ArticleVisual';

/** Cifra del titolo, grande: è già scritta nel titolo, quindi non si legge due volte. */
export function Cifra({ article, className = '' }: { article: Article; className?: string }) {
  const c = cifraDelTitolo(article);
  if (!c) return null;
  const numero = c.unita === '%' ? `${c.numero}%` : c.numero;
  return (
    <span className={`cifra ${className}`} aria-hidden="true">
      <span className="cifra-num" style={{ '--em': larghezzaCifra(numero) } as CSSProperties}>
        {numero}
      </span>
      {c.unita !== '%' && <span className="cifra-un">{c.unita}</span>}
    </span>
  );
}

/** Quello che si vede di un articolo negli elenchi: la foto o, se manca, la cifra del titolo. */
export function haVisivo(article: Article): boolean {
  return haFoto(article) || Boolean(cifraDelTitolo(article));
}

export function Visivo({ article, sizes, className = '' }: { article: Article; sizes: string; className?: string }) {
  return haFoto(article) ? (
    <ArticleVisual article={article} sizes={sizes} className={`w-full ${className}`} />
  ) : (
    <Cifra article={article} className={`cifra-riquadro ${className}`} />
  );
}

/** La data dello scadenzario legata all'articolo, appoggiata sulla foto. Sparisce quando è passata. */
export function Foglietto({ article }: { article: Article }) {
  const voce = prossimeScadenze(useOggi(), 99).find((s) => s.slug === article.slug);
  if (!voce) return null;
  const d = partiData(voce.data);
  return (
    <span className="foglietto">
      <span className="foglietto-tit">Segna la data</span>{' '}
      <time dateTime={voce.data}>
        <span className="foglietto-num">{d.giorno}</span>{' '}
        <span className="foglietto-mese">
          {d.mese} {d.anno}
        </span>
      </time>
    </span>
  );
}

function Titolo({ article, className }: { article: Article; className: string }) {
  return (
    <>
      <p>
        <Quando article={article} />
      </p>
      <Sponsor article={article} />
      <Link to={articleUrl(article)} className="mt-0.5 block">
        <h3 className={className}>{article.title}</h3>
      </Link>
    </>
  );
}

/** Foto o cifra a sinistra, titolo a destra. */
export function Medio({ article, somm = false }: { article: Article; somm?: boolean }) {
  const visivo = haVisivo(article);
  return (
    <article className="medio" data-visivo={visivo ? 'si' : 'no'}>
      {visivo && (
        <Link to={articleUrl(article)} className="medio-vis" aria-label={`Leggi: ${article.title}`} tabIndex={-1}>
          <Visivo article={article} sizes="(min-width: 1024px) 210px, 128px" className="aspect-[3/2]" />
        </Link>
      )}
      <div className="min-w-0">
        <Titolo article={article} className="tit-m" />
        {(somm || !visivo) && (
          <p className={`somm mt-1.5 max-sm:hidden ${visivo ? '' : 'line-clamp-3'}`}>{article.excerpt}</p>
        )}
      </div>
    </article>
  );
}

/** Foto sopra e titolo sotto; senza foto resta il titolo col sommario. */
export function Piccolo({ article, somm = false }: { article: Article; somm?: boolean }) {
  const visivo = haVisivo(article);
  return (
    <article className="piccolo" data-visivo={visivo ? 'si' : 'no'}>
      {visivo && (
        <Link to={articleUrl(article)} aria-label={`Leggi: ${article.title}`} tabIndex={-1}>
          <Visivo
            article={article}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 128px"
            className="aspect-[3/2]"
          />
        </Link>
      )}
      <div className="min-w-0">
        <Titolo article={article} className="tit-s" />
        {somm && <p className="somm mt-1.5 max-sm:hidden">{article.excerpt}</p>}
      </div>
    </article>
  );
}

/** Solo data e titolo. */
export function Breve({ article }: { article: Article }) {
  return (
    <article className="breve">
      <Titolo article={article} className="tit-s" />
    </article>
  );
}

/** Il pezzo forte di una sezione: foto grande, titolo, sommario. */
export function Forte({
  article,
  forma,
  h = 'tit-l',
  sizes = '(min-width: 1024px) 740px, 100vw',
  children,
}: {
  article: Article;
  /** sopra = foto e sotto il titolo · fianco = titolo a sinistra e foto a destra · dentro = titolo a destra della foto */
  forma: 'sopra' | 'fianco' | 'dentro';
  h?: string;
  sizes?: string;
  /** qualcosa dell'articolo da mostrare sotto il sommario */
  children?: ReactNode;
}) {
  return (
    <article className={`forte forte-${forma}`}>
      {haVisivo(article) && (
        <Link to={articleUrl(article)} className="forte-foto" aria-label={`Leggi: ${article.title}`} tabIndex={-1}>
          <Visivo article={article} sizes={sizes} className="aspect-[16/9]" />
          <Foglietto article={article} />
        </Link>
      )}
      <div className="min-w-0">
        <Titolo article={article} className={h} />
        <p className="somm mt-2 text-[17px]">{article.excerpt}</p>
        {children}
      </div>
    </article>
  );
}

/** Pezzo forte senza foto: la cifra del titolo su fondo rosso, col titolo dentro. */
export function ForteCifra({ article }: { article: Article }) {
  return (
    <article className="rosso">
      <Cifra article={article} />
      <div>
        <p>
          <Quando article={article} />
        </p>
        <Link to={articleUrl(article)} className="mt-0.5 block">
          <h3 className="tit-l">{article.title}</h3>
        </Link>
        <p className="mt-2 text-[17px] leading-snug">{article.excerpt}</p>
      </div>
    </article>
  );
}
