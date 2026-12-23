import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A visitor's situation on the left, what the company does about it on the right, as a link. */
export const Needs: React.FC<SectionProps & { items: { need: string; label: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="needs">
      {items.map((n) => (
        <li key={n.need}>
          <span>{joined(n.need)}</span>
          <A href={n.href}>{joined(n.label)}</A>
        </li>
      ))}
    </ul>
  </Section>
)
