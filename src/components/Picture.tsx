import React from 'react'
import { joined } from '@/components/Md'
import type { Media, Photo } from '@/types'

/** A photo from content/media, linked from the company's own website. */
export const Picture: React.FC<{ media: Media }> = ({ media }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading="lazy" src={media.url} width={media.width} />
)

export const Captioned: React.FC<{ photo: Photo }> = ({ photo }) => (
  <figure className="photo">
    <Picture media={photo.image} />
    {photo.caption && (
      <figcaption>
        {photo.caption.split('\n').map((line, i) => (i ? <span key={line}>{joined(line)}</span> : <strong key={line}>{joined(line)}</strong>))}
      </figcaption>
    )}
  </figure>
)
