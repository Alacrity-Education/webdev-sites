import React from 'react'
import type { Media } from '@/types'

/** A picture linked from eurosafetyinvest.ro. */
export const Picture: React.FC<{ media: Media; alt?: string; priority?: boolean }> = ({ media, alt, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={alt ?? media.alt}
    // The smallest originals (194 px) are not blown up.
    className={media.width < 300 ? 'pic pic-small' : 'pic'}
    decoding="async"
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
