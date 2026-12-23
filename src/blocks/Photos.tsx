import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Photo = { media: Media; caption: string }

/** Rows of photographs. Each takes a width in proportion to its shape, so a row has one height. */
export const Photos: React.FC<SectionProps & { rows: Photo[][]; actions?: Action[] }> = ({ rows, actions, ...section }) => (
  <Section {...section}>
    {rows.map((row) => (
      <div className="photo-row" key={row[0]!.media.id}>
        {row.map(({ media, caption }) => (
          <figure key={media.id} style={{ '--shape': media.width / media.height } as React.CSSProperties}>
            <Picture media={media} />
            <figcaption>{joined(caption)}</figcaption>
          </figure>
        ))}
      </div>
    ))}
    <Buttons actions={actions} />
  </Section>
)
