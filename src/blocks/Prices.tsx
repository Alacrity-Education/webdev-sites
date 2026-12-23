import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The published price list; its period stands in the section title. */
export const Prices: React.FC<SectionProps & { columns: string[]; rows: string[][]; note?: string }> = ({ columns, rows, note, ...section }) => (
  <Section {...section}>
    <table className="prices">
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
  </Section>
)
