import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<SectionProps & { missing: string; text: string }> = ({ missing, text, ...section }) => (
  <Section {...section} beside>
    <div className="placeholder">
      <strong>De completat: {missing}</strong>
      <p>
        <Md>{text}</Md>
      </p>
    </div>
  </Section>
)
