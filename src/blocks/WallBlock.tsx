import React from 'react'
import { Buttons } from '@/components/Md'
import { Wall } from '@/components/Wall'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const WallBlock: React.FC<SectionProps & { photos: Photo[]; link?: boolean; actions?: Action[] }> = ({ photos, link, actions, ...section }) => (
  <Section {...section}>
    <Wall link={link} photos={photos} />
    <Buttons actions={actions} quiet />
  </Section>
)
