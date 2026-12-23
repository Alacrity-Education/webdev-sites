import React from 'react'
import type { Media } from '@/types'

/** A photo, linked from the company's website unless we changed it. */
export const Picture: React.FC<{ media: Media; priority?: boolean; small?: boolean; sizes?: string }> = ({ media, priority, small, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.srcSet && sizes}
    src={(small && media.thumb) || media.url}
    srcSet={media.srcSet}
    width={media.width}
  />
)
