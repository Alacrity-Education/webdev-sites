import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Map of the streets around the factory, from OpenStreetMap. */
export const Place: React.FC<SectionProps & { alt: string; actions: Action[] }> = ({ alt, actions, ...section }) => (
  <Section {...section}>
    <figure className="map">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} height={560} loading="lazy" src="/harta-rampei.svg" width={1200} />
      <figcaption>
        Hartă: ©&nbsp;<a href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</a>
      </figcaption>
    </figure>
    {actions && (
      <div className="quiet">
        <Buttons actions={actions} />
      </div>
    )}
  </Section>
)
