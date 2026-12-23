import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The areas of each house. On phones every house becomes its own list. */
export const Areas: React.FC<SectionProps & { unit: string; columns: string[]; rows: string[][]; after?: string }> = ({ unit, columns, rows, after, ...section }) => (
  <Section {...section}>
    <table className="areas">
      <caption>{unit}</caption>
      <thead>
        <tr>
          <td />
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name}>
            <th scope="row">{joined(name!)}</th>
            {cells.map((c, i) => (
              <td data-label={columns[i]} key={columns[i]}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {after && <p className="after">{joined(after)}</p>}
  </Section>
)
