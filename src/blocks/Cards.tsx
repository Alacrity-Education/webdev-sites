import React from 'react'
import type { Action, Media } from '@/types'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

type Item = { title: string; meta?: string; href?: string; image?: Media; focus?: string }

/** Photo albums and members of the council. The whole card is the link. */
export const Cards: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li className="card" key={i.title}>
          {i.image && <Picture focus={i.focus} media={i.image} />}
          <div className="card-text">
            <h3>{i.href ? <A href={i.href}>{joined(i.title)}</A> : joined(i.title)}</h3>
            {i.meta && <p>{i.meta}</p>}
          </div>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
