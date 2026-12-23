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
          {/* A single value holds for every column: repeated in the table, written once where the rows are stacked. */}
          {columns.map((c, i) => (
            <td className={r.values.length === 1 && i > 0 ? 'same' : undefined} data-label={r.values.length > 1 ? c : undefined} key={c}>
              {joined(r.values.length === 1 ? r.values[0]! : r.values[i]!)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
