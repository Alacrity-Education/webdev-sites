import React from 'react'
import { Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos in a grid; an upright one takes two rows. */
export const Gallery: React.FC<SectionProps & { photos: Media[]; strip?: boolean; actions?: Action[] }> = ({ photos, strip, actions, ...section }) => (
  <Section {...section}>
    <ul className={`photos${strip ? ' strip' : ''}`}>
      {photos.map((p) => (
        <li className={p.height > p.width ? 'tall' : undefined} key={p.id}>
          <Picture media={p} />
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
