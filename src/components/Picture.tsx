import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from the company's own server in two widths. */
export const Picture: React.FC<{ media: Media; sizes?: string; priority?: boolean; focus?: string }> = ({ media, sizes = '(min-width: 60rem) 36rem, 92vw', priority, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={media.fit}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.small && sizes}
    src={media.url}
    srcSet={media.small && `${media.small} 768w, ${media.url} ${media.width}w`}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
