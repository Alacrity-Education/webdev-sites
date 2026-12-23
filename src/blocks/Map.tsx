import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The streets around the depot, drawn from OpenStreetMap (public/harta.svg). */
export const Map: React.FC<SectionProps & { alt: string; caption: string; actions?: Action[] }> = ({ alt, caption, actions, ...section }) => (
  <Section {...section}>
    <figure className="map">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} height={600} src="/harta.svg" width={900} />
      <figcaption>
        {joined(caption)} © <a href="https://www.openstreetmap.org/copyright">Contribuitorii OpenStreetMap</a>
      </figcaption>
    </figure>
    <Buttons actions={actions} />
  </Section>
)
