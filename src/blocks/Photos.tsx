import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Photos: React.FC<SectionProps & { photos: { image: Media; caption: string; focus?: string }[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <ul className="photos">
      {photos.map((p) => (
        <li key={p.image.id}>
          <figure>
            <Picture focus={p.focus} lang={section.lang} media={p.image} sizes="(min-width: 48rem) 38rem, 100vw" />
            <figcaption>{joined(p.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
