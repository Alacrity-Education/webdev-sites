import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Text with one or more pictures beside it; `wide` puts a panoramic picture above it. */
export const Figure: React.FC<SectionProps & { text: string[]; photos: Media[]; wide?: boolean }> = ({ text, photos, wide, ...section }) => (
  <Section {...section}>
    <div className={wide ? 'figure figure-wide' : 'figure'}>
      <div className="figure-photos">
        {photos.map((m) => (
          <Picture key={m.id} media={m} />
        ))}
      </div>
      <div className="prose">
        <Paragraphs text={text} />
      </div>
    </div>
  </Section>
)
