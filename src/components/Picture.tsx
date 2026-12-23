import React from 'react'
import type { Media } from '@/types'

/** A photo, linked from the company's website. */
export const Picture: React.FC<{ media: Media; priority?: boolean }> = ({ media, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={media.focus ? { objectPosition: media.focus } : undefined}
    width={media.width}
  />
)
