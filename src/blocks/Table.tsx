import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Prices: what is paid for, and how much. */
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
        {rows.map(([label, ...cells]) => (
          <tr key={label}>
            <th scope="row">{joined(label!)}</th>
            {cells.map((c) => (
              <td key={c}>{joined(c)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
