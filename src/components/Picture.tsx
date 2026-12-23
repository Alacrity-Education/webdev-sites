import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from valtryp.ro. The largest are 1024 px wide. */
export const Picture: React.FC<{ media: Media; eager?: boolean; className?: string }> = ({ media, eager, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} className={className} decoding="async" fetchPriority={eager ? 'high' : undefined} height={media.height} loading={eager ? undefined : 'lazy'} src={media.url} width={media.width} />
)
