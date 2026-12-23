import React from 'react'
import { Section, type SectionProps } from './Section'

/** Colours with their codes. `hex` only illustrates the shade. */
export const Swatches: React.FC<SectionProps & { items: { name: string; code: string; hex: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="swatches">
      {items.map((s) => (
        <li key={s.code}>
          <span aria-hidden="true" style={{ background: s.hex }} />
          <strong>{s.name}</strong>
          <span className="muted">{s.code}</span>
        </li>
      ))}
    </ul>
  </Section>
)
