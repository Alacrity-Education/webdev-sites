import Link from 'next/link'
import React from 'react'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; image: Media; links: Action[] }

/** The company's lines of business: a photo, what it is, and links straight to each page. */
export const Services: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.title}>
          <Picture media={s.image} />
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <ul>
            {s.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
)
