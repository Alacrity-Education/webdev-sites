import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export type Rows = { caption: string; columns: string[]; rows: string[][] }

/** Published figures. On phones each row becomes a small list, so no figure is hidden. */
export const SpecTable: React.FC<Rows> = ({ caption, columns, rows }) => (
  <table className="spec">
    <caption>{joined(caption)}</caption>
    <thead>
      <tr>
        {columns.map((c) => (
          <th key={c} scope="col">
            {c}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((r, n) => (
        <tr key={n}>
          <th scope="row">
            <Md>{r[0]!}</Md>
          </th>
          {r.slice(1).map((v, i) => (
            <td data-label={columns[i + 1]} key={columns[i + 1]}>
              <span>
                <Md>{v}</Md>
              </span>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

export const Table: React.FC<SectionProps & Rows & { note?: string }> = ({ caption, columns, rows, note, ...section }) => (
  <Section {...section}>
    <SpecTable caption={caption} columns={columns} rows={rows} />
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
