import copertineConTitolo from '@/data/copertine-con-titolo.json';
import type { Article } from '@/data/types';

const CON_TITOLO = new Set<string>(copertineConTitolo);

/**
 * Le copertine disegnate, con titolo o grafico dentro, restano nella pagina
 * dell'articolo: negli elenchi sarebbero un titolo ripetuto e illeggibile.
 */
export function haFoto(article: Article): boolean {
  return Boolean(article.image) && !CON_TITOLO.has(article.slug);
}
