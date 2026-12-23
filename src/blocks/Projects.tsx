import React from 'react'
import { Gallery } from '@/components/Gallery'
import { joined, Paragraphs } from '@/components/Md'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Project = { id: string; title: string; text?: string[]; photos: Photo[] }

/** Finished works: an index of names, then each one with its photos. */
export const Projects: React.FC<SectionProps & { items: Project[]; index?: string }> = ({ items, index, ...section }) => (
  <Section {...section}>
    {index && (
      <nav aria-label={index}>
        <ol className="index">
          {items.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`}>{joined(p.title)}</a>
            </li>
          ))}
        </ol>
      </nav>
    )}
    {items.map((p) => (
      <article className="project" id={p.id} key={p.id}>
        <div className="section-head">
          <h2>{joined(p.title)}</h2>
          <Paragraphs text={p.text} />
        </div>
        <Gallery first={8} photos={p.photos} />
      </article>
    ))}
  </Section>
)
