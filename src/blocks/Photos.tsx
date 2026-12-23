import React from 'react'
import { Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's photos at their own, small size. The text under each one says only what can be seen. */
export const Photos: React.FC<SectionProps & { photos: Media[]; actions?: Action[] }> = ({ photos, actions, ...section }) => (
  <Section {...section}>
    <ul className="photos">
      {photos.map((p) => (
        <li key={p.id}>
          <figure>
            <Picture media={{ ...p, alt: '' }} />
            <figcaption>{p.alt}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
