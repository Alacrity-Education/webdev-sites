import React from 'react'
import type { Media } from '@/types'

/** A photo: linked from the company's website, or one of our smaller copies in several widths. */
export const Picture: React.FC<{ media: Media; priority?: boolean; sizes?: string }> = ({ media, priority, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.variants && (sizes ?? '100vw')}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={media.focus ? { objectPosition: media.focus } : undefined}
    width={media.width}
  />
)
