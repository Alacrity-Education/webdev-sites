import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; image: Media; focus?: string }

/** What the company makes, one photo per group. The first one is twice as wide. */
export const Range: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="range">
      {items.map((s) => (
        <li key={s.href}>
          <Picture focus={s.focus} media={s.image} />
          <h3>
            <A href={s.href}>{joined(s.title)}</A>
          </h3>
          <p>{joined(s.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
