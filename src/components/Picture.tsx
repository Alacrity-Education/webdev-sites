import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from the company's own website. `focus` keeps the subject in view when cropped. */
export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    src={media.url}
    style={media.focus ? { objectPosition: media.focus } : undefined}
    width={media.width}
  />
)
