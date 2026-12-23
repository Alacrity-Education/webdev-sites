import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Text beside a photo. */
export const Split: React.FC<SectionProps & { text: string[]; media: Media }> = ({ text, media, ...section }) => (
  <Section {...section}>
    <div className="pair">
      <div>
        <Paragraphs text={text} />
      </div>
      <Picture media={media} />
    </div>
  </Section>
)
