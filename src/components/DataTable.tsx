import React from 'react'
import type { Table } from '@/types'

/** The #id of a model's table row, linked by the search on /produse. */
export const rowId = (model: string) => `m-${model.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

/** A table of models. On phones each row becomes a small block with its own labels (globals.css). */
export const DataTable: React.FC<{ table: Table }> = ({ table: { title, cols, rows } }) => (
  <table className="data">
    <caption>{title}</caption>
    <thead>
      <tr>
        {cols.map((c) => (
          <th key={c} scope="col">
            {c}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([model, ...cells]) => (
        <tr id={rowId(model!)} key={model}>
          <th scope="row">{model}</th>
          {cells.map((c, i) => (
            <td data-label={cols[i + 1]} key={cols[i + 1]}>
              {c.replace(/^-|(?<=…)-/g, '−')}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
