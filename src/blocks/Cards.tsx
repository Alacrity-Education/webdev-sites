import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The main kinds of work: photo, name, scope. The whole card is a link. */
export const Cards: React.FC<SectionProps & { items: { image: Media; name: string; text: string; href: string }[]; actions?: Action[]; note?: string }> = ({
  items,
  actions,
  note,
  ...section
}) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.name}>
          <A className="card" href={c.href}>
            <Picture media={c.image} />
            <h3>{joined(c.name)}</h3>
            <p>{joined(c.text)}</p>
          </A>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
