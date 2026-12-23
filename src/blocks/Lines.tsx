import Link from 'next/link'
import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Line = { name: string; href: string; text: string; mark: 'lightning' | 'panels' | 'lighting' }

/** The product lines. Each has the colour its own logo has at proenerg.ro. */
export const Lines: React.FC<SectionProps & { items: Line[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="lines">
      {items.map((l) => (
        <li className={`line line-${l.mark}`} key={l.href}>
          <h3>
            <Link href={l.href}>{joined(l.name)}</Link>
          </h3>
          <p>
            <Md>{l.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
