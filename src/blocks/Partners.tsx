import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Partner logos from the company's home page, at the size at which it shows them. */
export const Partners: React.FC<SectionProps & { logos: Media[] }> = ({ logos, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {logos.map((l) => (
        <li key={l.id}>
          <Picture media={l} />
        </li>
      ))}
    </ul>
  </Section>
)
