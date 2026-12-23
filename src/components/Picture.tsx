import React from 'react'
import type { Media } from '@/types'

/** A photo in the widths that add-photos.mjs made. */
export const Picture: React.FC<{ media: Media; sizes?: string; priority?: boolean; className?: string }> = ({ media, sizes = '(min-width: 60rem) 34rem, 92vw', priority, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.variants?.[1] ? sizes : undefined}
    src={media.url}
    srcSet={media.variants?.[1] && media.variants.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={{ objectPosition: media.focus }}
    width={media.width}
  />
)
