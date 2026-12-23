import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from confilerproduct.ro. The published photos are small: never shown wider than 1.15 times their size. */
export const Picture: React.FC<{ media: Media; className?: string }> = ({ media, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className ? `photo ${className}` : 'photo'}
    decoding="async"
    height={media.height}
    loading="lazy"
    src={media.url}
    style={{ maxWidth: `min(100%, ${Math.round(media.width * 1.15)}px)` }}
    width={media.width}
  />
)
