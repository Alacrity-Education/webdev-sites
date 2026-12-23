import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The company's addresses, side by side: what each is for, where, how to reach it. */
export const Places: React.FC<SectionProps & { items: { title: string; what: string; lines: string[] }[] }> = ({ items, ...head }) => (
  <Section {...head}>
    <ul className="places">
      {items.map((p) => (
        <li key={p.title}>
          <h3>{p.title}</h3>
          <p className="what">{joined(p.what)}</p>
          {p.lines.map((l) => (
            <p key={l}>
              <Md>{l}</Md>
            </p>
          ))}
        </li>
      ))}
    </ul>
  </Section>
)
