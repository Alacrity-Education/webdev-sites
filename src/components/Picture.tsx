import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; sizes: string; priority?: boolean; className?: string }> = ({ media: m, sizes, priority, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={m.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={m.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={sizes}
    src={m.url}
    srcSet={m.variants.map((v) => `${v.url} ${v.width}w`).join(', ')}
    width={m.width}
  />
)
