import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the clinic's own website. `zoom` enlarges it towards `focus`, to leave an edge out. */
export const Photo: React.FC<{ photo: Media; eager?: boolean }> = ({ photo, eager }) => (
  <img
    alt={photo.alt}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={photo.height}
    loading={eager ? 'eager' : 'lazy'}
    src={photo.url}
    style={photo.focus ? { objectPosition: photo.focus, ...(photo.zoom && { scale: photo.zoom, transformOrigin: photo.focus }) } : undefined}
    width={photo.width}
  />
)
