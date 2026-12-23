import React from 'react'
import type { Photo } from '@/types'

/** A photo linked from the company's website. They are at most 550 px wide: never show one much larger. */
export const Picture: React.FC<{ photo: Photo; priority?: boolean; alt?: string }> = ({ photo, priority, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={alt ?? photo.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={photo.height}
    loading={priority ? 'eager' : 'lazy'}
    src={photo.url}
    width={photo.width}
  />
)
