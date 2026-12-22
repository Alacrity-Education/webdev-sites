import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Set = { title: string; id: string; items: { image: Media; caption?: string }[] }

/** Render samples, at the size at which they were published. */
export const Samples: React.FC<SectionProps & { sets: Set[] }> = ({ sets, ...section }) => (
  <Section {...section}>
    {sets.map((s) => (
      <div id={s.id} key={s.id}>
        <h3>{s.title}</h3>
        <ul className="samples">
          {s.items.map((i) => (
            <li key={i.image.id}>
              <Picture media={i.image} />
              {i.caption && <p>{i.caption}</p>}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)
