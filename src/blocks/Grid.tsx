import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A small table with a header row and a header column. */
export const Grid: React.FC<SectionProps & { label: string; head: string[]; rows: string[][]; after?: string[] }> = ({ label, head, rows, after, ...section }) => (
  <Section {...section}>
    <table aria-label={label} className="grid">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {joined(h)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...rest]) => (
          <tr key={first}>
            <th scope="row">{joined(first ?? '')}</th>
            {rest.map((c, i) => (
              <td key={i}>{joined(c)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {after && (
      <div className="prose">
        {after.map((p) => (
          <p key={p}>
            <Md>{p}</Md>
          </p>
        ))}
      </div>
    )}
  </Section>
)
