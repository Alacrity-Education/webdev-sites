import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from butterflytrading.ro, or a smaller copy kept in public/foto. */
export const Picture: React.FC<{ media: Media; priority?: boolean; focus?: string; sizes?: string }> = ({ media, priority, focus, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.small && sizes}
    src={media.url}
    srcSet={media.small && `${media.small.url} ${media.small.width}w, ${media.url} ${media.width}w`}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
