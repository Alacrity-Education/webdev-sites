import React from 'react'
import type { Media } from '@/types'

/** A picture from content/media: a cropped copy of one of the company's own photographs, in several widths. */
export const Picture: React.FC<{ media: Media; sizes: string; first?: boolean }> = ({ media, sizes, first }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={first ? 'high' : undefined}
    height={media.height}
    loading={first ? 'eager' : 'lazy'}
    sizes={sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    width={media.width}
  />
)
