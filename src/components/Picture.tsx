import React from 'react'
import type { Media } from '@/types'

/** A photo in the widths we have. `sizes` says how wide it is drawn. */
export const Picture: React.FC<{ media: Media; sizes: string; priority?: boolean }> = ({ media, sizes, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={media.focus ? { objectPosition: media.focus } : undefined}
    width={media.width}
  />
)
