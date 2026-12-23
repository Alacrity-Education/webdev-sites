import React from 'react'
import { Picture } from '@/components/Picture'
import { A, Buttons, joined } from '@/components/Md'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Card = { label: string; href: string; media: Media; crop?: Media['crop'] }

/** Small photographs with a link under each. `beside` puts them to the right of the heading. */
export const Cards: React.FC<SectionProps & { cards: Card[]; beside?: boolean; actions?: Action[] }> = ({ cards, beside, actions, ...section }) => (
  <Section {...section} after={<Buttons actions={actions} />} beside={beside}>
    <ul className={`cards ${beside ? 'cards-3' : 'cards-4'}`}>
      {cards.map((c) => (
        <li key={c.href}>
          <A href={c.href}>
            <Picture crop={c.crop} media={c.media} />
            <span>{joined(c.label)}</span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
