import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Lang, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Short texts, each beside one small photo at its own size. */
export const Notes: React.FC<SectionProps & { items: { title: string; text: string[]; image: Media }[]; lang: Lang }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="notes">
      {items.map((n) => (
        <li key={n.title}>
          <Picture lang={section.lang} media={n.image} />
          <div>
            <h3>{joined(n.title)}</h3>
            <Paragraphs lang={section.lang} text={n.text} />
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
