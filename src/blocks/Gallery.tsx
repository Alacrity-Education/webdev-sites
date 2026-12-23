import React from 'react'
import { Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { photos: Media[]; actions?: Action[] }> = ({ photos, actions, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {photos.map((p) => (
        <li key={p.id}>
          <Picture media={p} />
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
