import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text?: string; image: Media; focus?: string }

/** The kinds of work, each card one link. `lead`: the first card takes four places. */
export const Catalog: React.FC<SectionProps & { items: Item[]; lead?: boolean; actions?: Action[] }> = ({ items, lead, actions, ...section }) => (
  <Section {...section}>
    <ul className={`cards${lead ? ' cards-lead' : ''}`}>
      {items.map((i, n) => (
        <li key={i.title}>
          <A className="card" href={i.href}>
            <Picture
              focus={i.focus}
              media={i.image}
              sizes={lead && !n ? '(min-width: 60rem) 50rem, 100vw' : '(min-width: 60rem) 24rem, (min-width: 36rem) 45vw, 100vw'}
            />
            <h3>{joined(i.title)}</h3>
            {i.text && <p>{joined(i.text)}</p>}
          </A>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
