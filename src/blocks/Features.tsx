import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; image: Media; href: string; link: string }

/** Product groups with a page of their own, each with one large photo. */
export const Features: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="features">
      {items.map((i) => (
        <li key={i.href}>
          <Picture media={i.image} />
          <h3>{joined(i.title)}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
          <p>
            <A className="more" href={i.href}>
              {i.link}
            </A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
