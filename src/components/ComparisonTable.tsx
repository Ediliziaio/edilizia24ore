import type { ComparisonTable as ComparisonTableData } from '@/data/types';

/** Celle con il solo importo («5.500-8.000 €»): restano su una riga. */
const SOLO_IMPORTO = /^[\d.,\s–-]+€$/;

/**
 * Editorial comparison table for Top-N articles.
 * Sul telefono ogni riga diventa una scheda (classe `schede`): il markup resta
 * quello di una tabella, con <caption> e <th scope>.
 */
export default function ComparisonTable({
  table,
  className = '',
}: {
  table: ComparisonTableData;
  className?: string;
}) {
  return (
    <div className={className} role="region" aria-label={table.caption}>
      <table className="tab schede">
        <caption>{table.caption}</caption>
        <thead>
          <tr>
            {table.columns.map((col, i) => (
              <th key={i} scope="col">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) =>
                ci === 0 ? (
                  <th key={ci} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={ci}
                    data-voce={table.columns[ci]}
                    className={SOLO_IMPORTO.test(cell) ? 'whitespace-nowrap' : undefined}
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
