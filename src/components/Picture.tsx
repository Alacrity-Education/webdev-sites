import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from tricorp-events.ro, cropped to 3:2 in a frame.
 *  `whole` shows all of it on white: product pictures. */
export const Picture: React.FC<{ media: Media; priority?: boolean; focus?: string; whole?: boolean }> = ({ media, priority, focus, whole }) => (
  <span className={whole ? 'frame frame-whole' : 'frame'}>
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
