import React from 'react'
import { Section, type SectionProps } from './Section'

/** Producers whose logos the company shows (public/marci). */
export const Brands: React.FC<SectionProps & { items: { name: string; file: string; width: number; height: number }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {items.map((b) => (
        <li key={b.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={b.name} height={b.height} loading="lazy" src={`/marci/${b.file}`} width={b.width} />
        </li>
      ))}
    </ul>
  </Section>
)
