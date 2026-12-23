import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; photo: Media }

/** Two or three departments side by side: photo, name, one sentence. The whole panel is the link. */
export const Pair: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="pair">
        {items.map((i) => (
          <li key={i.href + i.title}>
            <Picture lang={section.lang} media={i.photo} />
            <H>
              <a href={i.href}>{i.title}</a>
            </H>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
