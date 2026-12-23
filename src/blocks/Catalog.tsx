import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text?: string; image: Media }

/** Photos with a name and a line of text, each leading to a page. `objects` shows cut-out products whole. */
export const Catalog: React.FC<SectionProps & { items: Item[]; three?: boolean; objects?: boolean; actions?: Action[] }> = ({ items, three, objects, actions, ...section }) => (
  <Section {...section}>
    <ul className={`cards${three ? ' cards-3' : ''}${objects ? ' cards-items' : ''}`}>
      {items.map((i) => (
        <li key={i.title}>
          <A className="card" href={i.href}>
            <Picture media={i.image} />
            <strong>{joined(i.title)}</strong>
            {i.text && <span>{joined(i.text)}</span>}
          </A>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
