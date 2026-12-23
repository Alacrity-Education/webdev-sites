import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the company's site. The originals are small, so none is shown much larger than it is. */
export const Picture: React.FC<{ media: Media; priority?: boolean; decorative?: boolean }> = ({ media, priority, decorative }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={decorative ? '' : media.alt}
    decoding="async"
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
