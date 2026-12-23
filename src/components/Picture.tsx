import React from 'react'
import type { Media } from '@/types'
import { Photo } from './Photo'

/** A photo linked from ebactehnic.ro. The originals are small, so none is shown larger than it is. */
export const Picture: React.FC<{ media: Media; priority?: boolean; decorative?: boolean }> = ({ media, priority, decorative }) => (
  <span className="photo">
    <Photo
      alt={decorative ? '' : media.alt}
      decoding="async"
      height={media.height}
      loading={priority ? 'eager' : 'lazy'}
      src={media.url}
      width={media.width}
    />
  </span>
)
