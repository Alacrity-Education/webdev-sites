import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the company's own site, cropped by its box in globals.css. */
export const Picture: React.FC<{ media: Media; priority?: boolean; focus?: string }> = ({ media, priority, focus }) => (
  <span className={`pic${media.trim ? ' trim' : ''}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={media.alt}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      height={media.height}
      loading={priority ? 'eager' : 'lazy'}
      src={media.url}
      style={focus ? { objectPosition: focus } : undefined}
      width={media.width}
    />
  </span>
)
