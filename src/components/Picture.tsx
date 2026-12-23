import React from 'react'
import type { Media } from '@/types'

/** A photo linked from farlilcom.ro. The originals are strips of 680 × 159 px, so frames stay small. */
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
      style={{ objectPosition: focus }}
      width={media.width}
    />
  </span>
)
