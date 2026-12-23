import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Numbered steps, each with its photo (172 px wide at the source). */
export const Steps: React.FC<SectionProps & { items: Photo[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s, i) => (
        <li key={s.image.id}>
          <Picture media={s.image} />
          <p>
            <strong aria-hidden="true" className="step-no">{i + 1}</strong>
            {joined(s.caption ?? '')}
          </p>
        </li>
      ))}
    </ol>
  </Section>
)
