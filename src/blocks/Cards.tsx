import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photo, title, one or two sentences. The whole card leads to the page of its title. */
export const Cards: React.FC<SectionProps & { columns: 3 | 4; items: { title: string; text: string; href: string; image: Media }[] }> = ({ items, columns, ...section }) => (
  <Section {...section}>
    <ul className={`cards cards-${columns}`}>
      {items.map((i) => (
        <li key={i.title}>
          <Picture media={i.image} />
          <h3>
            <Link href={i.href}>{joined(i.title)}</Link>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
