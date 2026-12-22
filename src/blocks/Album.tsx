import React from 'react'
import { Gallery } from '@/components/Gallery'
import { joined, Md } from '@/components/Md'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Set = { id: string; title: string; text?: string; photos: Photo[]; numbered?: boolean }

/** Works with photos, one set each, with links to them on top; `numbered` when the photos show the order of the work. */
export const Album: React.FC<SectionProps & { sets: Set[] }> = ({ sets, ...section }) => (
  <Section {...section}>
    <nav aria-label="Lucrări cu fotografii" className="jump">
      <ul>
        {sets.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{joined(s.title)}</a>
          </li>
        ))}
      </ul>
    </nav>
    {sets.map((s) => (
      <section className="set" id={s.id} key={s.id}>
        <h2>{joined(s.title)}</h2>
        {s.text && (
          <p>
            <Md>{s.text}</Md>
          </p>
        )}
        <Gallery numbered={s.numbered} photos={s.photos} />
      </section>
    ))}
  </Section>
)
