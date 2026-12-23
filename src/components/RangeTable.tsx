import React from 'react'
import type { Range } from '@/types'
import { inch, pressure } from './size'

/** One cell for each size. Wide screens show it in its own column, phones under the figures. */
const Bar: React.FC<{ k: number }> = ({ k }) => (
  <span aria-hidden="true" className="bar">
    <i style={{ '--k': k } as React.CSSProperties} />
  </span>
)

/** One size table. The scale stands above the bars. */
export const RangeTable: React.FC<{ range: Range }> = ({ range: { sizes, groups, head } }) => {
  const n = sizes.length
  const ticks = [0, Math.round((n - 1) / 3), Math.round((2 * (n - 1)) / 3), n - 1]
  return (
    <>
      <table className="range" style={{ '--n': n } as React.CSSProperties}>
        <thead>
          <tr>
            <th scope="col">{head}</th>
            <th scope="col">Diametre</th>
            <td aria-hidden="true" className="scale">
              <div>
                {ticks.map((t) => (
                  <span key={t} style={{ left: `${((t + 0.5) / n) * 100}%` }}>
                    {sizes[t]}
                  </span>
                ))}
              </div>
            </td>
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.title}>
            <tr className="group">
              <th colSpan={3} scope="rowgroup">
                {g.title}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.p}>
                <th scope="row">{g.system === 'API 6A' ? r.p : pressure(g.system, r.p)}</th>
                <td>
                  <span className="code">{`DN ${sizes[0]} – DN ${r.max}`}</span>{' '}
                  <small>
                    {inch(sizes[0]!)}&nbsp;–&nbsp;{inch(r.max)}
                  </small>
                  <Bar k={sizes.indexOf(r.max) + 1} />
                </td>
                <td aria-hidden="true" className="bar-cell">
                  <Bar k={sizes.indexOf(r.max) + 1} />
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <p className="muted small">
        Dimensiuni din gamă, DN: {sizes.join(', ')}. Confirmați disponibilitatea înainte de comandă.
      </p>
    </>
  )
}
