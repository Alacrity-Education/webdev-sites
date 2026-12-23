import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { columns: string[]; rows: { label: string; values: string[] }[] }

/** A table with row headings. On phones each row is stacked and repeats its column names. */
export const Compare: React.FC<Props> = ({ columns, rows, ...section }) => (
  <Section {...section}>
    <CompareTable columns={columns} label={section.title} rows={rows} />
  </Section>
)

export const CompareTable: React.FC<{ columns: string[]; rows: Props['rows']; label?: string }> = ({ columns, rows, label }) => (
  <table aria-label={label} className="compare">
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
      {rows.map((r) => (
        <tr key={r.label}>
          <th scope="row">{joined(r.label)}</th>
          {/* One value for all columns when it is the same. */}
          {r.values.map((v, i) => (
            <td colSpan={r.values.length === 1 ? columns.length : undefined} data-label={r.values.length > 1 ? columns[i] : undefined} key={i}>
              {joined(v)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
