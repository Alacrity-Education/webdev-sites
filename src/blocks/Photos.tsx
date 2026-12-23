import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos of works at their published size (300 px wide), with the caption below. */
export const Photos: React.FC<SectionProps & { photos: Photo[]; actions?: Action[] }> = ({ photos, actions, ...section }) => (
  <Section {...section}>
    <ul className="photos">
      {photos.map((p) => (
        <li key={p.image.id}>
          <figure>
            <Picture media={p.image} />
            {p.caption && <figcaption>{joined(p.caption)}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
