import { Link } from 'react-router';

interface Props {
  etichetta: string;
  voci: { to: string; label: string; conta?: number }[];
}

/** Elenco di collegamenti in colonne: argomenti, sezioni. */
export default function Voci({ etichetta, voci }: Props) {
  return (
    <nav aria-label={etichetta}>
      <ul className="voci">
        {voci.map((v) => (
          <li key={v.to}>
            <Link to={v.to}>
              {v.label}
              {v.conta !== undefined && <span className="nota"> ({v.conta})</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
