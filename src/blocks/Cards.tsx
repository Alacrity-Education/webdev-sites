import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Cards that lead to a page; the whole card is the link. */
export const Cards: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((t) => (
        <li className="card" key={t.href}>
          <h3>
            <Link href={t.href}>{t.title}</Link>
          </h3>
          <p>{joined(t.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
