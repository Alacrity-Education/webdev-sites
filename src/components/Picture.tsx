import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from the company's own site. */
export const Picture: React.FC<{ media: Media; priority?: boolean; focus?: string }> = ({ media, priority, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
