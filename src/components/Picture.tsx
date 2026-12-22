import React from 'react'
import type { Media } from '@/types'

/** A picture from content/media, copied from the company's own website and cropped. */
export const Picture: React.FC<{ media: Media }> = ({ media }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading="lazy" src={media.url} width={media.width} />
)
