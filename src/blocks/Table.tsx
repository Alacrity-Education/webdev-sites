import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A small table, three columns at most so that it fits a phone. The first column names the row. */
export const Table: React.FC<SectionProps & { head: string[]; rows: string[][]; note?: string }> = ({ head, rows, note, ...section }) => (
  <Section {...section} beside>
    <div className="stack-s">
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {cells.map((c, i) => (
                <td key={i}>{joined(c)}</td>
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
    </div>
  </Section>
)
