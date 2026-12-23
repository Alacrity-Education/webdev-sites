import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Which work is done for which boilers. On a phone every row becomes a small list under its name. */
export const Coverage: React.FC<SectionProps & { columns: [string, string, string]; rows: [string, string, string][]; note?: string }> = ({ columns, rows, note, ...section }) => (
  <Section {...section}>
    <table className="coverage">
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
        {rows.map(([work, ...cells]) => (
          <tr key={work}>
            <th scope="row">{joined(work)}</th>
            {cells.map((c, i) => (
              <td data-label={columns[i + 1]} key={i}>
                <span>{joined(c)}</span>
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
