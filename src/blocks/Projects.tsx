import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Project = { id?: string; title: string; text?: string[]; photos: Media[] }

/** One work per row: name and text on the left, photos on the right at about the size they were published. */
export const Projects: React.FC<SectionProps & { items: Project[] }> = ({ items, ...section }) => (
  <Section {...section}>
    {items.map((p) => (
      <article className="project" id={p.id} key={p.title}>
        <div>
          <h3>{joined(p.title)}</h3>
          <Paragraphs text={p.text} />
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
