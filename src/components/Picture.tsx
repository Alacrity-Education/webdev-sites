import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from eco-horticultura.ro, or our own resized copy with its smaller sizes. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string; sizes?: string; whole?: boolean }> = ({
  media,
  className,
  priority,
  focus,
  sizes,
  whole,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    // Small originals are shown whole and at most at their own size.
    className={whole && media.width < 480 ? 'natural' : className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.srcSet ? sizes : undefined}
    src={media.url}
    srcSet={media.srcSet}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
