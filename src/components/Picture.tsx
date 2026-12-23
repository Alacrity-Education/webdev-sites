import React from 'react'
import type { Media } from '@/types'

/** A picture from content/media, with its smaller copies. `sizes` is the width it is shown at. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; sizes?: string }> = ({ media, className, priority, sizes }) => (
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
    srcSet={(media.variants?.length ?? 0) > 1 ? media.variants!.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
    style={media.focus ? { objectPosition: media.focus } : undefined}
    width={media.width}
  />
)
