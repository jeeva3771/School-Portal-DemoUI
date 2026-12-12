import { cn } from '../../utils/cn';

/**
 * Responsive list: a real <table> from md up, stacked cards on phones.
 * Both layouts keep the key field (the `isTitle` column) and the row actions (`isActions` column).
 *
 * column: { key, header, render(row), isTitle?, isActions?, hideOnCard?, className? }
 */
export function DataTable({ columns, rows, getRowKey, caption }) {
  const title = columns.find((c) => c.isTitle) ?? columns[0];
  const actions = columns.find((c) => c.isActions);
  const details = columns.filter((c) => c !== title && c !== actions && !c.hideOnCard);

  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={cn('px-4 py-3 font-semibold', c.className)}>
                  {c.isActions ? <span className="sr-only">{c.header}</span> : c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={getRowKey(row)} className="hover:bg-slate-50/70">
                {columns.map((c) => (
                  <td key={c.key} className={cn('px-4 py-3 align-middle', c.isActions && 'text-right', c.className)}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 md:hidden" aria-label={caption}>
        {rows.map((row) => (
          <li key={getRowKey(row)} className="rounded-xl border border-slate-200 bg-white p-4 shadow-card">
            <div className="min-w-0">{title.render(row)}</div>
            {details.length > 0 && (
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                {details.map((c) => (
                  <div key={c.key} className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">{c.header}</dt>
                    <dd className="mt-1 break-words">{c.render(row)}</dd>
                  </div>
                ))}
              </dl>
            )}
            {actions && <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">{actions.render(row)}</div>}
          </li>
        ))}
      </ul>
    </>
  );
}
