import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the clinic's own website. */
export const Photo: React.FC<{ photo: Media; eager?: boolean }> = ({ photo, eager }) => (
  <img
    alt={photo.alt}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={photo.height}
    loading={eager ? 'eager' : 'lazy'}
    src={photo.url}
    style={photo.focus ? { objectPosition: photo.focus } : undefined}
    width={photo.width}
  />
)
