import React from 'react'
import type { Media, Photo } from '@/types'

/** A photo from content/media, linked from the company's own website. */
export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)

/** Never shown wider than the original (about 640 px). */
export const Captioned: React.FC<{ photo: Photo; eager?: boolean }> = ({ photo, eager }) => (
  <figure className="photo">
    <Picture eager={eager} media={photo.image} />
    {photo.caption && <figcaption>{photo.caption}</figcaption>}
  </figure>
)
