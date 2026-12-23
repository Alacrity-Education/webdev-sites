import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** How each product is packed. A table on wide screens, stacked rows with their own labels on phones. */
export const Packing: React.FC<SectionProps & { head: string[]; rows: { href: string; cells: string[] }[]; note?: string }> = ({ head, rows, note, ...section }) => (
  <Section {...section}>
    <table className="packing">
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
        {rows.map(({ href, cells: [name, ...cells] }) => (
          <tr key={name}>
            <th scope="row">
              <Md>{`[${name}](${href})`}</Md>
            </th>
            {cells.map((c, i) => (
              <td data-label={head[i + 1]} key={i}>
                {joined(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="prose">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
