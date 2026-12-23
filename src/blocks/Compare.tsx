import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Published figures side by side. `widths` (mm) draws the profile depths at one scale. On phones each row is stacked. */
export const Compare: React.FC<SectionProps & { cols: string[]; rows: string[][]; widths?: number[] }> = ({ cols, rows, widths, ...section }) => (
  <Section {...section}>
    <table className="compare" data-cols={cols.length}>
      <thead>
        <tr>
          <td />
          {cols.map((c, i) => (
            <th key={c} scope="col">
              {widths && <span aria-hidden="true" className="depth" style={{ width: `${(widths[i]! / Math.max(...widths)) * 100}%` }} />}
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, ...cells]) => (
          <tr key={label}>
            <th scope="row">{joined(label!)}</th>
            {cells.map((c, i) => (
              <td data-label={cols[i]} key={i}>
                {joined(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
