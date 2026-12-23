import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media. The company's photos fade to white at the edges; the frame cuts that border off. */
export const Picture: React.FC<{ media: Media; priority?: boolean; className?: string }> = ({ media, priority, className }) => (
  <span className={className ? `frame ${className}` : 'frame'}>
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
