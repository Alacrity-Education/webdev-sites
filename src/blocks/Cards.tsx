import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; media: Media; focus?: string; href: string }

/** The kinds of labels: each card is one link. */
export const Cards: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture focus={i.focus} media={i.media} />
            <h3>{joined(i.title)}</h3>
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
