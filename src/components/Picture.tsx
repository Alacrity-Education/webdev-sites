import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from vt-trading.ro, or one of our smaller copies, with its three widths. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string; sizes?: string }> = ({
  media,
  className,
  priority,
  focus = media.focus,
  sizes = '(min-width: 56rem) 50vw, 100vw',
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
