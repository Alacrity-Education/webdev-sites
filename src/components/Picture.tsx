import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from naturasan.ro, or a trimmed copy from public/images. */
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
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
