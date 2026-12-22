import React from 'react'

import { type Common, nb, Rich, Section } from '@/components/site/ui'

type Cell = string | string[]
/** Prices. The first column names the row; on phones each row becomes a small block with the column names repeated. */
export const Table: React.FC<
  Common & { tables: { caption?: string; columns: string[]; rows: Cell[][] }[]; note?: string[] }
> = ({ tables, note, ...rest }) => (
  <Section {...rest}>
    <div className={tables.length > 1 ? 'tables' : undefined}>
      {tables.map((t, i) => (
        <table key={i} className={t.columns.length > 2 ? 'prices prices--stack' : 'prices'}>
          {t.caption && <caption>{nb(t.caption)}</caption>}
          <thead>
            <tr>
              {t.columns.map((c) => (
                <th key={c} scope="col">
                  {nb(c)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, j) => (
              <tr key={j}>
                {r.map((c, k) => {
                  const lines = (Array.isArray(c) ? c : [c]).map((l, n) => (
                    <span key={n} className="prices__line">
                      <Rich text={l} />
                    </span>
                  ))
                  return k === 0 ? (
                    <th key={k} scope="row">
                      {lines}
                    </th>
                  ) : (
                    <td key={k}>
                      <span className="prices__label" aria-hidden="true">
                        {nb(t.columns[k]!)}
                      </span>
                      <span>{lines}</span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
    {note && (
      <ul className="list notes">
        {note.map((n) => (
          <li key={n}>
            <Rich text={n} />
          </li>
        ))}
      </ul>
    )}
  </Section>
)
