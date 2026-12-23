import React from 'react'
import { Gallery } from '@/components/Gallery'
import { Buttons } from '@/components/Md'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos that open enlarged. `big` for a few of them, `tall` for upright photos, `docs` for upright scans shown whole. */
export const Album: React.FC<SectionProps & { photos: Photo[]; big?: boolean; tall?: boolean; docs?: boolean; actions?: Action[] }> = ({
  photos,
  big,
  tall,
  docs,
  actions,
  ...section
}) => (
  <Section {...section}>
    <Gallery kind={big ? 'big' : docs ? 'docs' : tall ? 'tall' : undefined} photos={photos} />
    <Buttons actions={actions} />
  </Section>
)
