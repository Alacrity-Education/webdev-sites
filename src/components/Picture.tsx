import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the company's own site. */
export const Picture: React.FC<{ media: Media; priority?: boolean; className?: string }> = ({ media, priority, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
