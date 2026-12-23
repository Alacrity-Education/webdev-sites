import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Small photos, at most their own size. */
export const Photos: React.FC<SectionProps & { photos: Media[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <ul className={photos.length % 3 ? 'photos photos-4' : 'photos'}>
      {photos.map((p) => (
        <li key={p.id}>
          <Picture lang={section.lang} media={p} />
        </li>
      ))}
    </ul>
  </Section>
)
