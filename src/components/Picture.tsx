import React from 'react'
import type { Media, Photo } from '@/types'

/** A photo from content/media, linked from the company's own website. */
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

/** A photo with the company's own caption. The originals are 466 px wide and never shown larger. */
export const Captioned: React.FC<{ photo: Photo; priority?: boolean }> = ({ photo, priority }) => (
  <figure className="photo">
    <Picture media={photo.image} priority={priority} />
    <figcaption>{photo.caption}</figcaption>
  </figure>
)
