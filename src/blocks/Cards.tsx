import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; image: Media; focus?: string }

/** Works, each with one photo, leading to its photos on the media page. */
export const Cards: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <Picture focus={i.focus} media={i.image} sizes="(max-width: 768px) 50vw, 300px" />
          <h3>
            <A href={i.href}>{joined(i.title)}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
