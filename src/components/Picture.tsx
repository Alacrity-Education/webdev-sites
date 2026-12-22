import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from imcop.ro. `cover` fills its frame; otherwise the product stands whole on white. */
export const Picture: React.FC<{ media: Media; priority?: boolean; cover?: boolean }> = ({ media, priority, cover }) => (
  <span className={cover ? 'frame cover' : 'frame'}>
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
  </span>
)
