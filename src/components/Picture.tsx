import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media; priority?: boolean; sizes?: string; className?: string }> = ({ media, priority, sizes, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={media.srcSet ? sizes : undefined}
    src={media.url}
    srcSet={media.srcSet}
    style={{ '--w': `${media.width}px`, '--r': media.width / media.height, objectPosition: media.focus } as React.CSSProperties}
    width={media.width}
  />
)
