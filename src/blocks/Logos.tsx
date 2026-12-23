import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Clients' logos; some link to the client's recommendation. */
export const Logos: React.FC<SectionProps & { items: { media: Media; href?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="logos">
      {items.map(({ media, href }) => (
        <li key={media.id}>
          <div>
            <Picture media={media} />
          </div>
          {href && (
            <A href={href}>
              Vezi recomandarea<span className="sr"> {media.alt}</span>
            </A>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
