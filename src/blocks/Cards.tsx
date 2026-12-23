import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photo, title and one line; the whole card is the link. */
export const Cards: React.FC<SectionProps & { items: { title: string; href: string; text: string; photo: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <Picture media={i.photo} ratio={4 / 5} />
          <h3>
            <A className="card-link" href={i.href}>
              {i.title}
            </A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
