import React from 'react'
import { Md } from './Md'

export type TableData = { columns: string[]; rows: string[][] }

/** The first column names the row. With three or more columns, rows become small cards on phones. */
export const DataTable: React.FC<TableData & { caption: string }> = ({ columns, rows, caption }) => (
  <table className={`table${columns.length > 2 ? ' table-stack' : ''}`}>
    <caption className="sr">{caption}</caption>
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
      {rows.map((r) => (
        <tr key={r.join('|')}>
          <th data-label={columns[0]} scope="row">
            <Md>{r[0]!}</Md>
          </th>
          {r.slice(1).map((v, i) => (
            <td data-label={columns[i + 1]} key={columns[i + 1]}>
              <Md>{v}</Md>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
