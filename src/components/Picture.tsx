import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; className?: string; sizes: string; first?: boolean }> = ({ media, className, sizes, first }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={first ? 'high' : undefined}
    height={media.height}
    loading={first ? 'eager' : 'lazy'}
    sizes={sizes}
    src={media.url}
    srcSet={media.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={{ objectPosition: media.focus }}
    width={media.width}
  />
)
