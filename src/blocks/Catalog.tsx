import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; focus?: string }

/** Products, each with its picture; the card leads to its page. */
export const Catalog: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={`cards cards-${items.length % 3 ? 4 : 3}`}>
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture focus={i.focus} lang={section.lang} media={i.image} />
            {section.title ? <h3>{joined(i.title)}</h3> : <h2 className="as-h3">{joined(i.title)}</h2>}
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
