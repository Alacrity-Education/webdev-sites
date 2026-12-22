import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from ecofresh.ro, cropped to 3:2 in a frame. */
export const Picture: React.FC<{ media: Media; priority?: boolean; focus?: string }> = ({ media, priority, focus }) => (
  <span className="frame">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={media.alt}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      height={media.height}
      loading={priority ? 'eager' : 'lazy'}
      src={media.url}
      style={{ objectPosition: focus, scale: media.zoom }}
      width={media.width}
    />
  </span>
)
