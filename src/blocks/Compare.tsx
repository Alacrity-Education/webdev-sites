import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Published figures side by side. On phones each system becomes a block of its own. */
export const Compare: React.FC<SectionProps & { columns: string[]; rows: { label: string; values: string[] }[] }> = ({ columns, rows, ...section }) => (
  <Section {...section}>
    <table className="compare">
      <thead>
        <tr>
          <td />
          {rows.map((r) => (
            <th key={r.label} scope="col">
              {r.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {columns.map((c, i) => (
          <tr key={c}>
            <th scope="row">{joined(c)}</th>
            {rows.map((r) => (
              <td data-label={r.label} key={r.label}>
                {joined(r.values[i]!)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
