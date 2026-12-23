import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Published figures of two systems side by side. On phones every value carries the name of its system. */
export const Compare: React.FC<SectionProps & { columns: { name: string; note: string }[]; rows: { label: string; values: string[] }[] }> = ({ columns, rows, ...section }) => (
  <Section {...section}>
    <table className="compare">
      <thead>
        <tr>
          <td />
          {columns.map((c) => (
            <th key={c.name} scope="col">
              {c.name}
              <span>{c.note}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{joined(r.label)}</th>
            {columns.map((c, i) => (
              <td data-label={c.name} key={c.name}>
                <span>
                  <Md>{r.values[i]!}</Md>
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
