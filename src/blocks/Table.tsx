import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Technical data from a catalogue. On phones every row becomes a small list with its own labels. */
export const Table: React.FC<SectionProps & { head: string[]; rows: string[][] }> = ({ head, rows, ...section }) => (
  <Section {...section}>
    <table className="data">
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
        {rows.map((r) => (
          <tr key={r[0]}>
            <th scope="row">{joined(r[0]!)}</th>
            {r.slice(1).map((v, i) => (
              <td data-label={head[i + 1]} key={i}>
                {joined(v)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
