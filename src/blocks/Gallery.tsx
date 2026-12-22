import React from 'react'
import type { Action, Media } from '@/types'
import { Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { images: Media[]; actions?: Action[] }> = ({ images, actions, ...section }) => (
  <Section {...section}>
    <div className="gallery">
      {images.map((m) => (
        <Picture key={m.id} media={m} />
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
