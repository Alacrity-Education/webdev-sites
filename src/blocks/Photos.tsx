import React from 'react'
import { Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Small photos, never larger than the published files. */
export const Photos: React.FC<SectionProps & { items: { image: Media }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="photos">
      {items.map(({ image }) => (
        <li key={image.id}>
          <Picture media={image} />
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
