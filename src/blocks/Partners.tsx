import React from 'react'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Suppliers' logos, as the company shows them. */
export const Partners: React.FC<SectionProps & { logos: Media[] }> = ({ logos, ...section }) => (
  <Section {...section}>
    <ul className="logos">
      {logos.map((l) => (
        <li key={l.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={l.alt} decoding="async" height={l.height} loading="lazy" src={l.url} width={l.width} />
        </li>
      ))}
    </ul>
  </Section>
)
