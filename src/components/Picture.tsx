import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from the official site. */
export const Picture: React.FC<{ media: Media; focus?: string }> = ({ media, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    height={media.height}
    loading="lazy"
    src={media.url}
    // The published size is the limit, also while the photo is missing.
    style={{ maxWidth: `min(100%, ${media.width}px)`, objectPosition: focus }}
    width={media.width}
  />
)
