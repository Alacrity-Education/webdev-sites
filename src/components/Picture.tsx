import React from 'react'
import type { Image } from '@/types'

export const Picture: React.FC<{ image: Image; className?: string; priority?: boolean }> = ({ image, className, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={image.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={image.height}
    loading={priority ? 'eager' : 'lazy'}
    src={image.url}
    width={image.width}
  />
)
