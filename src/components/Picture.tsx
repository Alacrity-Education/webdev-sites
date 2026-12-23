import React from 'react'
import type { Media } from '@/types'

/** A picture from content/media, linked from the company's own website. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string }> = ({ media, className, priority, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : media.zoom ? { transform: `scale(${media.zoom})` } : undefined}
    width={media.width}
  />
)
