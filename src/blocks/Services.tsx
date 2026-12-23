import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The company's activities side by side, as on its own home page. The whole column is a link. */
export const Services: React.FC<SectionProps & { items: { name: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.href}>
          <A href={s.href}>
            <h3>{joined(s.name)}</h3>
            <p>{joined(s.text)}</p>
            <span className="more">Detalii</span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
