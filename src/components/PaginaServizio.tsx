import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { Crumb } from '@/lib/seo';
import Breadcrumbs from './Breadcrumbs';

const PAGINE = [
  { to: '/chi-siamo', label: 'Chi siamo' },
  { to: '/metodologia', label: 'Metodologia delle classifiche' },
  { to: '/diventa-autore', label: 'Diventa autore' },
  { to: '/contatti', label: 'Contatti' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/cookie-policy', label: 'Cookie Policy' },
  { to: '/termini-e-condizioni', label: 'Termini e Condizioni' },
];

interface Props {
  crumbs: Crumb[];
  titolo: ReactNode;
  nota?: ReactNode;
  children: ReactNode;
}

/** Pagine sulla testata e note legali: titolo e indice a sinistra, testo a destra. */
export default function PaginaServizio({ crumbs, titolo, nota, children }: Props) {
  const qui = crumbs[crumbs.length - 1].path;
  return (
    <div className="gabbia pb-6 pt-4">
      <Breadcrumbs crumbs={crumbs} />
      <div className="servizio">
        <header className="servizio-testa">
          <h1 className="tit-pagina">{titolo}</h1>
          {nota && <p className="nota mt-2">{nota}</p>}
        </header>
        <article className="servizio-corpo testo">{children}</article>
        <nav aria-label="Pagine della testata" className="servizio-indice">
          <ul>
            {PAGINE.map((p) => (
              <li key={p.to}>
                <Link to={p.to} aria-current={p.to === qui ? 'page' : undefined}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
