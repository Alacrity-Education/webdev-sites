import React from 'react'
import type { Media, Photo } from '@/types'

/** A photo from content/media. */
export const Picture: React.FC<{ media: Media; priority?: boolean }> = ({ media, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)

/** A photo with a caption. The originals are small, so CSS keeps them close to their own width. */
export const Captioned: React.FC<{ photo: Photo; priority?: boolean }> = ({ photo, priority }) => (
  <figure className="photo">
    <Picture media={photo.image} priority={priority} />
    <figcaption>{photo.caption}</figcaption>
  </figure>
)
