import React from 'react'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { images: PhotoData[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <div className="gallery">
      {images.map((i) => (
        <Photo key={i.url} photo={i} />
      ))}
    </div>
  </Section>
)
