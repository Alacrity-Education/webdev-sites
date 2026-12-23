import React from 'react'
import { joined } from '@/components/Md'
import { PhotoRow } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photographs grouped by the building they were made for. */
export const Galleries: React.FC<SectionProps & { galleries: { id: string; title: string; photos: Media[] }[] }> = ({ galleries, ...section }) => (
  <Section {...section}>
    <div className="galleries">
      {galleries.map((g) => (
        <article id={g.id} key={g.id}>
          <h3>{joined(g.title)}</h3>
          <PhotoRow photos={g.photos} />
        </article>
      ))}
    </div>
  </Section>
)
