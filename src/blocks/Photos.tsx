import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** A row of photos. The company publishes most of them small, so they are never drawn large. */
export const Photos: React.FC<SectionProps & { photos: { image: Media }[]; note?: string }> = ({ photos, note, ...section }) => (
  <Section {...section}>
    <ul className="cards photos">
      {photos.map((p) => (
        <li key={p.image.id}>
          <Picture className="tile" media={p.image} sizes="(max-width: 34rem) 100vw, (max-width: 60rem) 50vw, 24rem" />
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
  </Section>
)
