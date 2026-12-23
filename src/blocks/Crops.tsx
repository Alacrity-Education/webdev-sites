import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; zoom?: number }

/** The other crops: small photo, name and varieties; the whole card leads to the crop's page. */
export const Crops: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="crops">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card crop" href={i.href}>
            <span className="crop-photo">
              <Picture media={i.image} zoom={i.zoom} />
            </span>
            <div>
              <h3>{i.title}</h3>
              <p>{joined(i.text)}</p>
            </div>
          </A>
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
  </Section>
)
