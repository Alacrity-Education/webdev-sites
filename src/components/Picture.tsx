import React from 'react'
import type { Media } from '@/types'

/** A photo in a 4:3 frame, the shape of the firm's own files. */
export const Picture: React.FC<{ media: Media; priority?: boolean }> = ({ media, priority }) => (
  <span className="frame">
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
