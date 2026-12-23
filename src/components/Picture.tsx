import React from 'react'
import type { Locale, Media } from '@/types'

/** A photo from content/media: linked from the company's site, or our cropped copy of one. */
export const Picture: React.FC<{ media: Media; locale: Locale; priority?: boolean }> = ({ media, locale, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt[locale]}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
