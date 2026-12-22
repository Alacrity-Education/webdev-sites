import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** One building from the ground up: photos in the order of the work, so they are numbered. */
export const Stages: React.FC<SectionProps & { items: { image: Media; caption: string; focus?: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ol className="stages">
      {items.map((s, n) => (
        <li key={s.image.id}>
          <Picture focus={s.focus} media={s.image} />
          <p>
            <strong>{n + 1}</strong> {joined(s.caption)}
          </p>
        </li>
      ))}
    </ol>
    <Buttons actions={actions} />
  </Section>
)
