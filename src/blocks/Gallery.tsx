import React from 'react'
import type { Action, Media } from '@/types'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { items: { image: Media; caption: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <div className="gallery">
      {items.map((i) => (
        <figure key={i.image.id}>
          <a href={i.image.url}>
            <Picture media={i.image} />
          </a>
          <figcaption>{joined(i.caption)}</figcaption>
        </figure>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
