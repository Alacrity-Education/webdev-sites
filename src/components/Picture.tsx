import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from tamazol.ro. `zoom` enlarges a small product around `origin`. */
export const Picture: React.FC<{ media: Media; priority?: boolean; focus?: string; zoom?: number; origin?: string }> = ({ media, priority, focus, zoom, origin }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus || zoom ? { objectPosition: focus, scale: zoom, transformOrigin: origin } : undefined}
    width={media.width}
  />
)
