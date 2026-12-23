import React from 'react'
import { A } from '@/components/Md'
import type { Action } from '@/types'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: { id: string; name: string; link?: Action }[]; placeholder?: PlaceholderProps }

/** The events of the menu, each with its own address (#bsda). */
export const Events: React.FC<Props> = ({ items, placeholder, ...section }) => (
  <Section {...section}>
    <div>
      <ul className="services">
        {items.map((e) => (
          <li id={e.id} key={e.id}>
            {e.name}
            {e.link && <A href={e.link.href}>{e.link.label}</A>}
          </li>
        ))}
      </ul>
      {placeholder && <PlaceholderBox {...placeholder} />}
    </div>
  </Section>
)
