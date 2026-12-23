import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the company's site, or our lighter copy of one that was too heavy. */
export const Picture: React.FC<{ media: Media; priority?: boolean; alt?: string; className?: string }> = ({ media, priority, alt, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={alt ?? media.alt}
    className={className}
    decoding="async"
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
