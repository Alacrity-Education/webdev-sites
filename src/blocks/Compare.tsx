import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Published figures, one product per row. On phones each product becomes a block of its own. */
export const Compare: React.FC<SectionProps & { columns: string[]; rows: { label: string; href?: string; values: string[] }[] }> = ({ columns, rows, ...section }) => (
  <Section {...section}>
    <table className="compare">
      <thead>
        <tr>
          <th scope="col">
            <span className="sr">Produs</span>
          </th>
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
            <th scope="row">{r.href ? <A href={r.href}>{joined(r.label)}</A> : joined(r.label)}</th>
            {columns.map((c, i) => (
              <td data-label={c} key={c}>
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
