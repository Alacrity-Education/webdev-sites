import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; image: Media }

/** Kinds of work, each leading to a work of that kind in the portfolio. */
export const Types: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="types">
      {items.map((i) => (
        <li key={i.href}>
          <Picture media={i.image} />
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
