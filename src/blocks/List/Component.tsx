import React from 'react'
import type { Action, Media } from '@/types'
import { Card } from '@/components/Card'
import { Buttons } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

type Item = { title: string; text?: string; meta?: string; href?: string; image?: Media }

/** Titled entries as cards: projects, people, rules, thematic trails. */
export const ListBlock: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <Card key={i.title} {...i} />
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
