import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media: linked from stahlpres.ro, or our cropped copy. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean }> = ({ media, className, priority }) => (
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
