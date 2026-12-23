import React from 'react'
import type { Media } from '@/types'

export const srcSet = (m: Media) => (m.variants && m.variants.length > 1 ? m.variants.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined)

/** A photo from content/media, with its smaller copies. `sizes` is the width it takes on the page. */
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
    sizes={srcSet(media) ? sizes : undefined}
    src={media.url}
    srcSet={srcSet(media)}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
