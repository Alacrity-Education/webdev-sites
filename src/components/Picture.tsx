import React from 'react'
import type { Media } from '@/types'

/** A photograph from content/media, linked from the company's own website. */
export const Picture: React.FC<{ media: Media; first?: boolean }> = ({ media, first }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" fetchPriority={first ? 'high' : undefined} height={media.height} loading={first ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
