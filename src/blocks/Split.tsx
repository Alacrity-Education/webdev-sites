import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Text beside a photo. */
export const Split: React.FC<SectionProps & { text: string[]; list?: string[]; image: Media; focus?: string; flip?: boolean }> = ({ title, text, list, image, focus, flip, ...section }) => (
  <Section {...section}>
    <div className={`split${flip ? ' flip' : ''}`}>
      <div className="prose">
        <h2>{title}</h2>
        <Paragraphs list={list} text={text} />
      </div>
      <figure>
        <Picture focus={focus} media={image} />
      </figure>
    </div>
  </Section>
)
