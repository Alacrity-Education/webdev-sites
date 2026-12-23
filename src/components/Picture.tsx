import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media. The published photos are about 150 px wide, so they are shown at that size. */
export const Picture: React.FC<{ media: Media; priority?: boolean }> = ({ media, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading={priority ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
