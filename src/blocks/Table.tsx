import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export type Data = { title?: string; head: string[]; rows: string[][] }

export const DataTable: React.FC<Data> = ({ title, head, rows }) => (
  <div>
    {title && <h3>{title}</h3>}
    <table className={`data cols-${head.length}`}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.join()}>
            <th scope="row">
              <Md>{r[0]!}</Md>
            </th>
            {r.slice(1).map((v, i) => (
              <td data-label={head[i + 1]} key={head[i + 1]}>
                <Md>{v}</Md>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

/** Technical data: one table, or several short ones side by side. On phones the rows of wide tables become lists. */
export const Table: React.FC<SectionProps & { tables: Data[] }> = ({ tables, ...section }) => (
  <Section {...section}>
    <div className={tables.length > 1 ? 'tables' : undefined}>
      {tables.map((t, i) => (
        <DataTable key={i} {...t} />
      ))}
    </div>
  </Section>
)
