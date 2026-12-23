import React from 'react'
import type { Media, Photo } from '@/types'

/** A photo from content/media, linked from the company's own website unless it had to be resized. */
export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)

/** Photos of one row share a height: each takes width in proportion to its shape, and none is enlarged much. */
export const Captioned: React.FC<{ photo: Photo }> = ({ photo: { image, caption } }) => {
  const ratio = image.width / image.height
  return (
    <figure style={{ flex: `${ratio.toFixed(3)} 1 ${(ratio * 15).toFixed(2)}rem`, maxWidth: `${(ratio * 21).toFixed(2)}rem` }}>
      <Picture media={image} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
