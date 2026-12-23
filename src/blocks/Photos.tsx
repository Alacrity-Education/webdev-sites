import React from 'react'
import { Buttons } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Photos: React.FC<SectionProps & { items: Photo[]; columns?: 2 | 3 | 4; actions?: Action[] }> = ({ items, columns = 2, actions, ...section }) => (
  <Section {...section}>
    <div className={`photos photos-${columns}`}>
      {items.map((p) => (
        <Captioned key={p.image.id} photo={p} />
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
