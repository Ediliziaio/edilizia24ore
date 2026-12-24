import { Link } from 'react-router';

interface Props {
  name: string;
}

/**
 * Editorial accountability box.
 *
 * Articles carry a collective byline, so instead of a fabricated author
 * profile this points readers at the two pages that actually answer "who
 * wrote this and how": the newsroom page and the ranking methodology.
 */
export default function AuthorBox({ name }: Props) {
  return (
    <section aria-label="Chi ha scritto questo articolo" className="mt-9 border-t border-ink pt-4">
      <h2 className="text-[18px] font-bold text-ink">{name}</h2>
      <p className="somm mt-1.5">
        Gli articoli sono redatti a partire da fonti ufficiali, schede tecniche dei produttori
        e rilevazioni di prezzo, e aggiornati quando cambiano norme o condizioni di mercato.
        Le fonti sono citate nel testo.
      </p>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
        <Link to="/chi-siamo" className="collega">
          Chi siamo e come lavoriamo
        </Link>
        <Link to="/metodologia" className="collega">
          Metodologia delle classifiche
        </Link>
      </p>
    </section>
  );
}
