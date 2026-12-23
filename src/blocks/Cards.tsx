import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Card = { title: string; href: string; image: Media; focus?: string; text?: string }

/** Links with a photo: kinds of products or finished projects. */
export const Cards: React.FC<SectionProps & { items: Card[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={items.length % 4 && items.length % 3 === 0 ? 'cards cards-3' : 'cards'}>
      {items.map((i) => (
        <li key={i.title}>
          <A href={i.href}>
            <Picture focus={i.focus} media={i.image} />
            <strong>{joined(i.title)}</strong>
          </A>
          {i.text && <p>{joined(i.text)}</p>}
        </li>
      ))}
    </ul>
  </Section>
)
