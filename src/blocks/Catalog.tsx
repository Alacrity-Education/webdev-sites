import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media }

/** Pages with a photo each: the kinds of work, the type houses. `small` puts four in a row. */
export const Catalog: React.FC<SectionProps & { items: Item[]; small?: boolean; actions?: Action[] }> = ({ items, small, actions, ...section }) => (
  <Section {...section}>
    <ul className={`cards${small ? ' cards-small' : ''}`}>
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture media={i.image} />
            {section.title ? <h3>{joined(i.title)}</h3> : <h2>{joined(i.title)}</h2>}
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
