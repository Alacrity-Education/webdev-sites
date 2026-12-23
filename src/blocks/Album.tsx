import React from 'react'
import { Gallery } from '@/components/Gallery'
import { Buttons } from '@/components/Md'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos that open enlarged. */
export const Album: React.FC<SectionProps & { photos: Media[]; actions?: Action[] }> = ({ photos, actions, ...section }) => (
  <Section {...section}>
    <Gallery locale={section.locale} photos={photos} />
    <Buttons actions={actions} />
  </Section>
)
