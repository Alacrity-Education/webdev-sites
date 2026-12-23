import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { head: string[]; rows: string[][]; note?: string }

/** Kinds of work by voltage. On phones each row becomes a block, with the column names beside the values. */
export const Voltages: React.FC<Props> = ({ head, rows, note, ...section }) => (
  <Section {...section}>
    <table className="voltages">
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
            <th scope="row">{joined(name!)}</th>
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
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
