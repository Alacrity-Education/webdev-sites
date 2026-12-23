import React from 'react'
import type { Media } from '@/types'

/** A picture from content/media: a part cut from a page picture of eurotag.ro, saved at twice its size. */
export const Picture: React.FC<{ media: Media; className?: string; first?: boolean }> = ({ media, className, first }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={first ? 'high' : undefined}
    height={media.height}
    loading={first ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
