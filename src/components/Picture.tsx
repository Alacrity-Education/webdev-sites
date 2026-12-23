import React from 'react'
import type { Media } from '@/types'

export const Picture: React.FC<{ media: Media }> = ({ media }) => (
  <figure className="picture">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={media.alt} decoding="async" height={media.height} loading="lazy" src={media.url} width={media.width} />
    {media.caption && <figcaption>{media.caption}</figcaption>}
  </figure>
)
