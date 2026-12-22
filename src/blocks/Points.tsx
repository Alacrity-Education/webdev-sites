import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short titled statements, two by two. */
export const Points: React.FC<SectionProps & { items: { title: string; text: string; href?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="points">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.href ? <Link href={i.href}>{joined(i.title)}</Link> : joined(i.title)}</h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
