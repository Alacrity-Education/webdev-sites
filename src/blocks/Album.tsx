import React from 'react'
import { Gallery } from '@/components/Gallery'
import { Buttons } from '@/components/Md'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Captioned photos that open enlarged. */
export const Album: React.FC<SectionProps & { photos: Photo[]; actions?: Action[] }> = ({ photos, actions, ...section }) => (
  <Section {...section}>
    <Gallery photos={photos} />
    <Buttons actions={actions} />
  </Section>
)
