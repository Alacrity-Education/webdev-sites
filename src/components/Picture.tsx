import React from 'react'
import type { Media } from '@/types'

/** A picture from content/media: linked from tipocar.ro, or a smaller copy kept in public/images. */
export const Picture: React.FC<{ media: Media; className?: string; first?: boolean; sizes?: string }> = ({ media, className, first, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={first ? 'high' : undefined}
    height={media.height}
    loading={first ? 'eager' : 'lazy'}
    sizes={media.variants && sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    width={media.width}
  />
)
