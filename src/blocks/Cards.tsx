import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Four works with one photo each, leading to all their photos. */
export const Cards: React.FC<SectionProps & { items: { title: string; href: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.href}>
          <Picture media={c.image} />
          <h3>
            <Link href={c.href}>{joined(c.title)}</Link>
          </h3>
        </li>
      ))}
    </ul>
  </Section>
)
