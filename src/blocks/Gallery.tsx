import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's own small photographs, side by side at the same height. */
export const Gallery: React.FC<SectionProps & { photos: { media: Media; caption: string }[]; actions?: Action[] }> = ({ photos, actions, ...section }) => (
  <Section {...section}>
    <ul className={`gallery gallery-${photos.length}`}>
      {photos.map((p) => (
        <li key={p.media.id}>
          <figure>
            <Picture media={p.media} />
            <figcaption>{joined(p.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
