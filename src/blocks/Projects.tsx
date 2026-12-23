import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Project = { id: string; title: string; text?: string; photos: Media[] }

/** One work per row: its name on the left, its photos on the right, at the size they were published. */
export const Projects: React.FC<SectionProps & { items: Project[] }> = ({ items, ...section }) => (
  <Section {...section}>
    {items.map((p) => (
      <article className="row" id={p.id} key={p.id}>
        <div>
          <h3>{joined(p.title)}</h3>
          {p.text && <p>{joined(p.text)}</p>}
        </div>
        <ul className="shots">
          {p.photos.map((m) => (
            <li key={m.id}>
              <Picture media={m} />
            </li>
          ))}
        </ul>
      </article>
    ))}
  </Section>
)
