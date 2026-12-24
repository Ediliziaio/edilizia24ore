import type { ReactNode } from 'react';

interface Props {
  titolo: string;
  descrizione: string;
  conteggio: ReactNode;
  children: ReactNode;
}

/**
 * Apertura delle pagine di sezione: titolo e descrizione affiancati. Sul
 * telefono le notizie cominciano subito e la descrizione le segue.
 */
export default function TestataSezione({ titolo, descrizione, conteggio, children }: Props) {
  return (
    <div className="sezione">
      <h1 className="tit-pagina">{titolo}</h1>
      <div className="sezione-descr">
        <p className="somm">{descrizione}</p>
        <p className="nota mt-1">{conteggio}</p>
      </div>
      <div className="sezione-corpo">{children}</div>
    </div>
  );
}
