import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, in several widths. */
export const Picture: React.FC<{ media: Media; eager?: boolean; className?: string; sizes?: string }> = ({ media, eager, className, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    height={media.height}
    loading={eager ? undefined : 'lazy'}
    sizes={media.variants && sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={{ objectPosition: media.focus }}
    width={media.width}
  />
)
