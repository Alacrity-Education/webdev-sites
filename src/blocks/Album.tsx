import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos that open enlarged. `tall` is for doors: upright frames, more in a row. */
export const Album: React.FC<SectionProps & { photos: Photo[]; tall?: boolean }> = ({ photos, tall, ...section }) => (
  <Section {...section}>
    <div className={tall ? 'tall' : undefined}>
      <Gallery photos={photos} />
    </div>
  </Section>
)
