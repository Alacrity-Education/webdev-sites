import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; label?: string }

/** The services, each a round-cornered photo that leads to its page. `label` is a short remark such as "În curând". */
export const Catalog: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <div className="shot">
              <Picture className="tile" media={i.image} sizes="(max-width: 34rem) 100vw, (max-width: 60rem) 50vw, 18rem" />
              {i.label && <span className="label">{i.label}</span>}
            </div>
            <h3>{joined(i.title)}</h3>
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
  </Section>
)
