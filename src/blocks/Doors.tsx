import React from 'react'
import { type DrawingName, Drawing } from '@/components/Drawings'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Door = { drawing: DrawingName; title: string; text: string; href: string }

/** The usual reasons to come here, each with its drawing. The whole card is the link. */
export const Doors: React.FC<SectionProps & { items: Door[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="doors">
      {items.map((d) => (
        <li key={d.href}>
          <Drawing name={d.drawing} />
          <h3>
            <A href={d.href}>{joined(d.title)}</A>
          </h3>
          <p>{joined(d.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
