import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; sizes?: string; eager?: boolean }> = ({ media, sizes = '(min-width: 60rem) 36rem, 100vw', eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    sizes={sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    width={media.width}
  />
)
