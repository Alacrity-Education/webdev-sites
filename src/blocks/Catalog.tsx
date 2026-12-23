import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text?: string; image: Media; focus?: string }

/** Cards with one photo: categories, galleries and works. */
export const Catalog: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture focus={i.focus} media={i.image} />
            {section.title ? <h3>{i.title}</h3> : <h2>{i.title}</h2>}
            {i.text && <p>{joined(i.text)}</p>}
          </A>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
