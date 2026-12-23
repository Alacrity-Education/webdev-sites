import React from 'react'
import type { Battery } from '@/data/catalog'

const lei = (n: number) =>
  `${n.toLocaleString('ro-RO', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}\u00a0lei`
const COLS = [
  ['b-name', 'Tip'],
  ['b-ah', 'Capacitate'],
  ['b-a', 'Pornire'],
  ['b-size', 'Dimensiuni, borne'],
  ['b-price', 'Preț, fără dată'],
] as const

/** On phones each row is stacked, so the roles keep it a table for screen readers. */
export const BatteryTable: React.FC<{ label: string; items: Battery[] }> = ({ label, items }) => {
  // A column nobody has a value for is left out.
  const cols = COLS.filter(
    ([k]) =>
      (k !== 'b-size' || items.some((b) => b.size)) && (k !== 'b-a' || items.some((b) => b.a)),
  )
  const has = (k: string) => cols.some(([c]) => c === k)
  return (
    <table aria-label={label} className="batteries" role="table">
      <thead role="rowgroup">
        <tr role="row">
          {cols.map(([k, c]) => (
            <th className={k} key={k} role="columnheader" scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {items.map((b, i) => (
          <tr key={b.name + i} role="row">
            <th className="b-name" role="rowheader" scope="row">
              {b.name}
            </th>
            <td className="b-ah" role="cell">
              {b.ahText ?? (b.ah ? `${b.ah}\u00a0Ah` : '')}
            </td>
            {has('b-a') && (
              <td className="b-a" role="cell">
                {b.a ? `${b.a}\u00a0A` : ''}
              </td>
            )}
            {has('b-size') && (
              <td className="b-size" role="cell">
                {b.size && `${b.size.replace(/x/g, '\u00a0×\u00a0')}\u00a0mm`}
                {b.size && b.poles && ', '}
                {b.poles && <span className="nowrap">{b.poles}</span>}
              </td>
            )}
            <td className="b-price" role="cell">
              {b.price ? lei(b.price) : 'la cerere'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
