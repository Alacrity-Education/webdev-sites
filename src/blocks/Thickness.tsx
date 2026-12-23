import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Largest sheet thickness for each way of cutting, in mm, drawn as plates at one scale. */
export const Thickness: React.FC<SectionProps & { items: { title: string; mm: number }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="thickness">
      {items.map((s) => (
        <li key={s.title}>
          <span aria-hidden="true" className="sheet" style={{ '--mm': s.mm } as React.CSSProperties} />
          <h3>{joined(s.title)}</h3>
          <p>
            până la <strong>{s.mm} mm</strong>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
