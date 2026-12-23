import React from 'react'
import type { Media } from '@/types'

/** A picture from content/media, most of them linked from the company's own website. Many are small,
 *  so none is shown much larger than it is. */
export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} style={{ maxWidth: `min(100%, ${Math.round(media.width * 1.25)}px)` }} width={media.width} />
)
