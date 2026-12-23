import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, with its smaller copies. */
export const Picture: React.FC<{ media: Media; sizes: string; className?: string; priority?: boolean; focus?: string }> = ({
  media,
  sizes,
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
    sizes={sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
