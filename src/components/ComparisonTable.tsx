import type { ComparisonTable as ComparisonTableData } from '@/data/types';

/** Celle con il solo importo («5.500-8.000 €»): restano su una riga. */
const SOLO_IMPORTO = /^[\d.,\s–-]+€$/;

/**
 * Editorial comparison table for Top-N articles.
 * Responsive: horizontal scroll on small screens with a sticky first column.
 * Semantic <table>/<caption>/<th scope> markup for table rich snippets and
 * AI Overview extraction (rendered in the prerendered HTML).
 */
export default function ComparisonTable({
  table,
  className = '',
}: {
  table: ComparisonTableData;
  className?: string;
}) {
  return (
    <div className={`overflow-x-auto ${className}`} tabIndex={0} role="region" aria-label={table.caption}>
      <table className="tab max-md:min-w-[660px]">
        <caption>{table.caption}</caption>
        <thead>
          <tr>
            {table.columns.map((col, i) => (
              <th key={i} scope="col" className={i === 0 ? 'left-0 z-10 bg-white max-sm:sticky' : ''}>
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
                  <th key={ci} scope="row" className="left-0 z-10 bg-white max-sm:sticky max-sm:max-w-[150px]">
                    {cell}
                  </th>
                ) : (
                  <td key={ci} className={SOLO_IMPORTO.test(cell) ? 'whitespace-nowrap' : undefined}>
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
