import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The same measures at two moments, side by side. */
export const Then: React.FC<SectionProps & { years: [string, string]; rows: [string, string, string][] }> = ({ years, rows, ...section }) => (
  <Section {...section}>
    <table className="then">
      <thead>
        <tr>
          <td />
          <th scope="col">{years[0]}</th>
          <th scope="col">{years[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, a, b]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{joined(a)}</td>
            <td>{joined(b)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)
