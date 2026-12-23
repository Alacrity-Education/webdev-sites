import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { text: string[]; images: PhotoData[] }> = ({ text, images, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
      <div className="gallery">
        {images.map((i) => (
          <Photo key={i.url} photo={i} />
        ))}
      </div>
    </div>
  </Section>
)
