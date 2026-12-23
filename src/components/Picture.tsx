import React from 'react'
import type { Media } from '@/types'

/** The originals are small, so the CSS shows none much larger than it is. */
export const Picture: React.FC<{ media: Media; priority?: boolean }> = ({ media, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
