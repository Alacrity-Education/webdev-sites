import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from deltafish.ro, or a smaller copy in public/images. */
export const Picture: React.FC<{ media: Media; priority?: boolean; focus?: string; sizes?: string }> = ({ media, priority, focus, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.srcSet ? (sizes ?? '(min-width: 56rem) 36rem, 100vw') : undefined}
    src={media.thumb ?? media.url}
    srcSet={media.srcSet}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
