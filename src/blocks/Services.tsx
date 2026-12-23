import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Card = { name: string; limit: string; text: string; href: string; photo: Media }

/** The four services of the original front page, each with the power it goes up to. */
export const Services: React.FC<SectionProps & { cards: Card[] }> = ({ cards, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {cards.map((c) => (
        <li key={c.href}>
          <Picture media={c.photo} />
          <h3>
            <Link href={c.href}>{joined(c.name)}</Link>
          </h3>
          <p className="limit">{joined(c.limit)}</p>
          <p>{joined(c.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
