import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A table whose first column names the row. With `stack`, rows become small lists on phones. */
export const Table: React.FC<SectionProps & { head: string[]; rows: string[][]; stack?: boolean; notes?: string[] }> = ({ head, rows, stack, notes, ...section }) => (
  <Section {...section}>
    <table className={stack ? 'stacked' : undefined}>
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
          <tr key={r[0]}>
            <th scope="row">{joined(r[0]!)}</th>
            {r.slice(1).map((c, i) => (
              <td data-label={head[i + 1]} key={head[i + 1]}>
                {joined(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {notes?.map((n) => (
      <p className="note" key={n}>
        {joined(n)}
      </p>
    ))}
  </Section>
)
