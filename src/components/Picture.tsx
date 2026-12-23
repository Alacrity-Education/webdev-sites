import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from the company’s site, or a changed copy in public/images. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string }> = ({
  media,
  className,
  priority,
  focus,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.small ? "(min-width: 56rem) 46rem, 100vw" : undefined}
    src={media.url}
    srcSet={media.small ? `${media.small} 640w, ${media.url} ${media.width}w` : undefined}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
