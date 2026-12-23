import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from the company's own site, at the size published there. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string; alt?: string }> = ({
  media,
  className,
  priority,
  focus,
  alt,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={alt ?? media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
