import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Published figures, one product per row. On phones each product becomes a block of its own. */
export const Systems: React.FC<SectionProps & { columns: string[]; rows: { label: string; href: string; values: string[] }[] }> = ({ columns, rows, ...section }) => (
  <Section {...section}>
    <table className="systems">
      <thead>
        <tr>
          <th scope="col">Sistem</th>
          {columns.map((c) => (
            <th key={c} scope="col">
              {joined(c)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">
              <a href={r.href}>{r.label}</a>
            </th>
            {columns.map((c, i) => (
              <td data-label={c} key={c}>
                <Md>{r.values[i]!}</Md>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
