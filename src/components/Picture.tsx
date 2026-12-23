import React from 'react'
import type { Media } from '@/types'

/** A photo of the company, converted from its site or brochures. Never shown larger than it is. */
export const Picture: React.FC<{ media: Media; priority?: boolean }> = ({ media, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={{ maxWidth: `min(100%, ${media.width}px)` }}
    width={media.width}
  />
)
