import type { Article } from '@/data/types';

/**
 * La cifra scritta nel titolo («BCE al 2,75%», «i 300 milioni»): prende il posto
 * della foto nei pezzi che ne sono privi. Vale solo un numero con la sua unità, e
 * solo se sta nel titolo: niente che il lettore non trovi scritto subito accanto.
 */
const CIFRA = /([+−–-]?\d{1,3}(?:[.,]\d+)?)\s?(%|mila euro|milioni|miliardi)/;

export function cifraDelTitolo(article: Article): { numero: string; unita: string } | null {
  const m = CIFRA.exec(article.title);
  return m ? { numero: m[1].replace(/^[-–]/, '−'), unita: m[2] } : null;
}

/** Larghezza della cifra in «em», per scriverla grande quanto lo spazio che ha. */
export function larghezzaCifra(numero: string): number {
  return [...numero].reduce((w, c) => w + (/\d/.test(c) ? 0.43 : /[.,]/.test(c) ? 0.2 : c === '%' ? 0.7 : 0.5), 0);
}

/** Vero anche quando lo sponsor è dichiarato soltanto nella prima riga dell'articolo. */
export function ePagato(article: Article): boolean {
  if (article.sponsor) return true;
  return /^\**Contenuto sponsorizzato/i.test(article.intro?.[0] ?? '');
}
