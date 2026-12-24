/**
 * Marchio della testata: un quadrante da ventiquattro tacche, una per ora, con
 * quella in alto accesa. Il nome è testo vero, nel carattere del sito.
 */
const TACCHE = Array.from({ length: 23 }, (_, i) => (i + 1) * 15);

export function Quadrante() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="2.7">
        {TACCHE.map((g) => (
          <path key={g} d={g % 90 === 0 ? 'M24 1v10' : 'M24 1v7'} transform={`rotate(${g} 24 24)`} />
        ))}
      </g>
      <path d="M24 1v21" stroke="var(--segnale, var(--rosso))" strokeWidth="4.2" />
    </svg>
  );
}

export default function Marchio() {
  return (
    <span className="marchio">
      <Quadrante />
      <span>
        <span className="marchio-nome">Edilizia 24 Ore</span>
        <span className="marchio-campo">Bonus e fisco edilizio</span>
      </span>
    </span>
  );
}
