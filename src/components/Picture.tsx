import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: our own copies in several widths, or one linked file. */
export const Picture: React.FC<{ media: Media; sizes: string; className?: string; eager?: boolean; maxHeight?: number }> = ({ media, sizes, className, eager, maxHeight }) => (
  <img
    alt={media.alt}
    className={className}
    fetchPriority={eager ? 'high' : undefined}
    height={media.height}
    loading={eager ? undefined : 'lazy'}
    sizes={media.variants && sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    // The width is set before the photo loads, so links to a section land in the right place.
    style={{ objectPosition: media.focus, width: maxHeight && Math.round(Math.min(media.width, (maxHeight * media.width) / media.height)) }}
    width={media.width}
  />
)
