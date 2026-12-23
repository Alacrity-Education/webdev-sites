import React from 'react'
import type { Media, Photo } from '@/types'

/** A photo from content/media, linked from the company's own website. The originals are 600 px wide. */
export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)

/** Always cut to 4:3, because some originals are upright. */
export const Captioned: React.FC<{ photo: Photo }> = ({ photo }) => (
  <figure className="photo">
    <Picture media={photo.image} />
    {photo.caption && <figcaption>{photo.caption}</figcaption>}
  </figure>
)
