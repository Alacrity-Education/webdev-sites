import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from compactgrup.ro. Small published pictures (`fit`) keep their size. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean; focus?: string }> = ({ media, className = '', priority, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={`${media.fit === 'contain' ? 'contain ' : ''}${className}`.trim() || undefined}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
