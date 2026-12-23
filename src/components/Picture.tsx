import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from develtor.ro. They are 565 px wide, so never show them much larger. */
export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" fetchPriority={eager ? 'high' : undefined} height={media.height} loading={eager ? undefined : 'lazy'} src={media.url} width={media.width} />
)
