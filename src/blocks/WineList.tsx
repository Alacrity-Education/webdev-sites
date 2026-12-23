import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The wines sold from the cask: colour, taste, grape. */
export const WineList: React.FC<SectionProps & { head: string[]; rows: string[][] }> = ({ head, rows, ...section }) => (
  <Section {...section}>
    <table className="wines">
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
          <tr key={r.join()}>
            <th scope="row">{r[0]}</th>
            <td>{r[1] || '–'}</td>
            <td>{r[2] ? joined(r[2]) : '–'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
