import React from 'react'
import { joined } from './Md'

/** A data table. On phones every row becomes a small card, so no figure is hidden (see globals.css). */
export const Table: React.FC<{ columns: string[]; rows: string[][]; label: string }> = ({ columns, rows, label }) => (
  <table aria-label={label} className={`table cols-${columns.length > 6 ? 'many' : columns.length}`}>
    <thead>
      <tr>
        {columns.map((c) => (
          <th key={c} scope="col">
            {c}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((r, i) => (
        <tr key={i}>
          {r.map((v, j) =>
            j ? (
              <td data-label={columns[j]} key={j}>
                {joined(v)}
              </td>
            ) : (
              <th data-label={columns[0]} key={j} scope="row">
                {joined(v)}
              </th>
            ),
          )}
        </tr>
      ))}
    </tbody>
  </table>
)
