import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list, with an optional photo beside them. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; image?: Media }> = ({ text, list, image, ...section }) => (
  <Section {...section}>
    <div className={image ? 'with-image' : undefined}>
      <div className="prose">
        <Paragraphs list={list} text={text} />
      </div>
      {image && <Picture media={image} />}
    </div>
  </Section>
)
