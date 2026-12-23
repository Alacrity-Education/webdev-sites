import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { heads: [string, string]; rows: { label: string; cells: [string, string] }[]}

/** Two things side by side; on phones each row is stacked. */
export const Compare: React.FC<Props> = ({ heads, rows, ...section }) => (
  <Section {...section}>
    <table className="compare">
      <thead>
        <tr>
          <td />
          {heads.map((h) => (
            <th key={h} scope="col">
              {joined(h)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{joined(r.label)}</th>
            {r.cells.map((c, i) => (
              <td data-head={heads[i]} key={i}>
                {joined(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
