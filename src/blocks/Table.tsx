import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { caption: string; columns: string[]; rows: string[][]; note?: string }

/** A table whose rows become small lists on phones. The first cell of a row names it. */
export const Table: React.FC<Props> = ({ caption, columns, rows, note, ...section }) => (
  <Section {...section}>
    <Sheet caption={caption} columns={columns} rows={rows} />
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)

export const Sheet: React.FC<{ caption: string; columns: string[]; rows: string[][] }> = ({ caption, columns, rows }) => (
  <table className="sheet">
    <caption className="sr">{caption}</caption>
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
      {rows.map(([name, ...cells]) => (
        <tr key={name}>
          <th scope="row">
            <Md>{name!}</Md>
          </th>
          {cells.map((c, i) => (
            <td data-label={columns[i + 1]} key={columns[i + 1]}>
              {joined(c)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
