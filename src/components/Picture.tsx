import React from 'react'
import type { Media } from '@/types'

/** A photo linked from justconsulting.ro. */
export const Picture: React.FC<{ media: Media; priority?: boolean; className?: string }> = ({ media, priority, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={className}
    decoding="async"
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
