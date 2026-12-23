import React from 'react'
import { Section, type SectionProps } from './Section'

/** Ground areas as squares, all at one scale. */
export const Areas: React.FC<SectionProps & { areas: number[] }> = ({ areas, ...section }) => (
  <Section {...section}>
    <ul className="areas">
      {areas.map((a) => (
        <li key={a} style={{ flexGrow: Math.sqrt(a) }}>
          <span aria-hidden="true" />
          {`${a}\u00a0m²`}
        </li>
      ))}
    </ul>
  </Section>
)
