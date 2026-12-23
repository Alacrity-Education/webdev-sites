import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the company's own site. Most are 500 × 300 px, so none is shown much larger than that. */
export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
