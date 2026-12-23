import React from 'react'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The farm's own short film; nothing is loaded before the visitor starts it. */
export const Film: React.FC<SectionProps & { src: string; poster: Media; label: string; caption: string }> = ({ src, poster, label, caption, ...section }) => (
  <Section {...section}>
    <figure className="film">
      <video aria-label={label} controls height={poster.height} muted playsInline poster={poster.url} preload="none" src={src} width={poster.width} />
      <figcaption>{caption}</figcaption>
    </figure>
  </Section>
)
