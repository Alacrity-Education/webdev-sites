import React from 'react'
import { Gallery } from '@/components/Gallery'
import { joined, Paragraphs } from '@/components/Md'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title?: string; id?: string; text?: string[]; photos?: Photo[] }

/** One or more galleries under a common heading: the styles of a product, or the projects of a year. */
export const Galleries: React.FC<SectionProps & { groups: Group[]; shape?: 'tiles' | 'square' | 'row' }> = ({ groups, shape, ...section }) => (
  <Section {...section}>
    {groups.map((g, i) => (
      <div className="group" id={g.id} key={g.title ?? i}>
        {g.title && <h3>{joined(g.title)}</h3>}
        <Paragraphs text={g.text} />
        {g.photos && <Gallery label={g.title ?? section.title ?? ''} photos={g.photos} shape={shape} />}
      </div>
    ))}
  </Section>
)
