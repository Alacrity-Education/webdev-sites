import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media. `small` is a copy cut for phones. */
export const Picture: React.FC<{ media: Media; priority?: boolean }> = ({ media, priority }) => (
  <picture>
    {media.small && <source media="(max-width: 55.99rem)" srcSet={media.small} />}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={media.alt}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      height={media.height}
      loading={priority ? 'eager' : 'lazy'}
      src={media.url}
      width={media.width}
    />
  </picture>
)
