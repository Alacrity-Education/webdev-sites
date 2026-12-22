import React from 'react'
import type { Photo } from './content'

export const Pic = ({
  photo,
  sizes,
  eager,
  alt,
  className,
}: {
  photo: Photo
  sizes: string
  eager?: boolean
  /** "" when the text next to it already says the same. */
  alt?: string
  className?: string
}) => (
  // The static export has no image server: linked photos and ready-made copies only.
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={photo.variants?.[0]?.url ?? photo.url}
    srcSet={photo.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    sizes={photo.variants && sizes}
    width={photo.width}
    height={photo.height}
    alt={alt ?? photo.alt}
    className={className}
    style={{ objectPosition: photo.focus }}
    loading={eager ? 'eager' : 'lazy'}
  />
)
