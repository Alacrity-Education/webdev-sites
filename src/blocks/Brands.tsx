import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The brand marks the company shows on its front page, in its order. */
export const Brands: React.FC<SectionProps & { marks: Media[] }> = ({ marks, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {marks.map((m) => (
        <li key={m.id}>
          <Picture media={m} />
        </li>
      ))}
    </ul>
  </Section>
)
