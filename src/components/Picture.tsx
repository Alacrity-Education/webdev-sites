import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from tipautoimpex.ro, or our smaller copy in several widths. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string; sizes?: string }> = ({
  media,
  className,
  priority,
  focus,
  sizes = '(min-width: 56rem) 36rem, 100vw',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.variants && sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
