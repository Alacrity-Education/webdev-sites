import React from 'react'
import type { Media } from '@/types'

/**
 * A picture from content/media, linked from the company's own site and never shown larger than it is.
 * `crop` keeps only the first pixels from the top: the printed caption under a drawing is repeated as text.
 */
export const Picture: React.FC<{ media: Media; priority?: boolean }> = ({ media, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    height={media.crop ?? media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={{
      maxWidth: `min(100%, ${media.width}px)`,
      ...(media.crop && { aspectRatio: `${media.width} / ${media.crop}`, objectFit: 'cover', objectPosition: 'top' }),
    }}
    width={media.width}
  />
)
