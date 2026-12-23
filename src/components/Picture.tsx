import React from 'react'
import type { Media } from '@/types'

/** A photo linked from quidt.ro. `alt=""` when the caption beside it already says what it shows. */
export const Picture: React.FC<{ media: Media; priority?: boolean; alt?: string }> = ({ media, priority, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={alt ?? media.alt}
    decoding="async"
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
