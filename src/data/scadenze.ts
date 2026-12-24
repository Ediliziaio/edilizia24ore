import { getArticleBySlug } from './articles';
import { formatDateIT } from '@/lib/seo';

/**
 * Scadenzario: solo date scritte in un articolo del sito.
 *
 * Per aggiungerne una: data ISO, tema in una o due parole, testo breve e slug
 * dell'articolo che la riporta. Se l'articolo non esiste più, o se nel suo testo
 * quella data non compare (per esempio perché è stata corretta), la voce non si
 * mostra: lo controlla `verificata`. Le date passate escono da sole.
 */
export interface Scadenza {
  /** AAAA-MM-GG */
  data: string;
  tema: string;
  testo: string;
  slug: string;
}

const ELENCO: Scadenza[] = [
  {
    data: '2026-12-31',
    tema: 'Detrazioni',
    testo: 'Ultimo giorno per i bonifici con il 50% sull’abitazione principale, regole 2026',
    slug: 'news-bonus-ristrutturazioni-50-2026',
  },
  {
    data: '2027-01-20',
    tema: 'Dati Istat',
    testo: 'Produzione nelle costruzioni: esce il dato di novembre',
    slug: 'produzione-costruzioni-ottobre-2026-istat',
  },
  {
    data: '2027-01-29',
    tema: 'Dl 220/2026',
    testo: 'Termine per la conversione in legge del decreto su project financing e caro materiali',
    slug: 'project-financing-dl-220-art-193',
  },
  {
    data: '2027-03-18',
    tema: 'Dati Istat',
    testo: 'Prezzi delle abitazioni: prossima diffusione dell’indice',
    slug: 'prezzi-case-iii-trimestre-2026-istat-omi',
  },
  {
    data: '2027-04-15',
    tema: 'Transizione 5.0',
    testo: 'Domanda di erogazione al GSE per i progetti già ammessi',
    slug: 'transizione-50-erogazione-contributo-progetti-ammessi',
  },
];

function verificata(s: Scadenza): boolean {
  const articolo = getArticleBySlug(s.slug);
  if (!articolo) return false;
  const testo = JSON.stringify(articolo);
  const data = formatDateIT(s.data);
  return testo.includes(data) || testo.includes(data.replace(/^1 /, '1° '));
}

const SCADENZE = ELENCO.filter(verificata).sort((a, b) => a.data.localeCompare(b.data));

/** Le prossime scadenze, da oggi compreso in avanti. */
export function prossimeScadenze(oggi: string, quante = 5): Scadenza[] {
  return SCADENZE.filter((s) => s.data >= oggi).slice(0, quante);
}
