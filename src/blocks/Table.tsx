import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { columns: string[]; rows: string[][]; note?: string }

/** A comparison. The first column names the row; on phones each row becomes a small block. */
export const Table: React.FC<Props> = ({ columns, rows, note, ...section }) => (
  <Section {...section}>
    <table className="table">
      <caption className="sr">{section.title}</caption>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {joined(c)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([head, ...cells]) => (
          <tr key={head}>
            <th scope="row">{joined(head!)}</th>
            {cells.map((c, i) => (
              <td data-label={columns[i + 1]} key={columns[i + 1]}>
                <Md>{c}</Md>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
