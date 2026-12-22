import React from 'react'
import type { Media } from '@/types'

/** A picture from content/media: linked from fiade.ro, or our own file in public/. */
export const Picture: React.FC<{ media: Media; className?: string; priority?: boolean }> = ({ media, className, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={media.alt} className={className} decoding="async" height={media.height} loading={priority ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
