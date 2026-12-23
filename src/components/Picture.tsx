import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the company's own site. Published at 250 px, so it is never shown much larger than that. */
export const Picture: React.FC<{ media: Media }> = ({ media }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading="lazy" src={media.url} width={media.width} />
)
