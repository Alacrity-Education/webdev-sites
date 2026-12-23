import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from the company's website, or our resized copy with several widths. */
export const Picture: React.FC<{ media: Media; sizes?: string; eager?: boolean }> = ({ media, sizes, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    sizes={media.variants && sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    width={media.width}
  />
)
