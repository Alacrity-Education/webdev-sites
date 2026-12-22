import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; image: Media; focus?: string }

/** Fields of work with a photo: a small square, or with `whole` the full photo at its own size. */
export const Areas: React.FC<SectionProps & { items: Item[]; whole?: boolean }> = ({ items, whole, ...section }) => (
  <Section {...section}>
    <ul className={whole ? 'areas areas-whole' : 'areas'}>
      {items.map((i) => (
        <li key={i.href}>
          <Picture focus={i.focus} media={i.image} />
          <div>
            <h3>
              <A href={i.href}>{joined(i.title)}</A>
            </h3>
            <p>{joined(i.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
