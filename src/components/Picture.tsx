import React from 'react'
import type { Media } from '@/types'

/** A photo: linked from tehnoland.ro, or a smaller copy of one of the company's own photos.
 *  `sizes` is the width it takes on the page; without it the full file is used. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string; sizes?: string }> = ({
  media,
  className,
  priority,
  focus,
  sizes = '(min-width: 48rem) 36rem, 92vw',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.variants ? sizes : undefined}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
