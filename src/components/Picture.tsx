import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; eager?: boolean; sizes?: string }> = ({ media, eager, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    sizes={media.variants && sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    width={media.width}
  />
)
