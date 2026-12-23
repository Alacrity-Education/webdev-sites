import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Side = { title: string; image: Media; caption?: string; text: string[] }

/** Two ways of ordering a house, side by side. */
export const Duo: React.FC<SectionProps & { sides: Side[]; actions?: Action[] }> = ({ sides, actions, ...section }) => (
  <Section {...section}>
    <div className="duo">
      {sides.map((s) => (
        <article key={s.title}>
          <figure>
            <Picture media={s.image} sizes="(min-width: 48rem) 36rem, 92vw" />
            {s.caption && <figcaption>{joined(s.caption)}</figcaption>}
          </figure>
          <h3>{joined(s.title)}</h3>
          <Paragraphs text={s.text} />
        </article>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
