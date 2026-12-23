import React from 'react'
import { Buttons } from '@/components/Md'
import { Photos } from '@/components/Photos'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos of finished garments. `row`: one line of them, as a sample. */
export const Gallery: React.FC<SectionProps & { photos: Media[]; row?: boolean; actions?: Action[] }> = ({ photos, row, actions, ...section }) => (
  <Section {...section}>
    <Photos images={photos} row={row} />
    <Buttons actions={actions} />
  </Section>
)
