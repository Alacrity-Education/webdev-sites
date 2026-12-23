import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { image?: Media; focus?: string; size: string; title: string; text: string }

/** Three entries, each led by its figure; with photos for works, without for plain values. */
export const Featured: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="featured">
      {items.map((i) => (
        <li key={i.title}>
          {i.image && <Picture focus={i.focus} media={i.image} sizes="(max-width: 768px) 100vw, 400px" />}
          <h3>{joined(i.title)}</h3>
          <p className="size">{i.size.replaceAll(' ', '\u00a0')}</p>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
