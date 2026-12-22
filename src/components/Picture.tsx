import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from picoral.ro. They are at most 150 px wide, so never enlarge them. */
export const Picture: React.FC<{ media: Media }> = ({ media }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading="lazy" src={media.url} width={media.width} />
)
