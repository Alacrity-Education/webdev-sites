import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text: string; href: string }

/** The four activities of the company, each leading to its part of the services page. */
export const Activities: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.name}>
          <h3>
            <Link href={i.href}>{i.name}</Link>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
