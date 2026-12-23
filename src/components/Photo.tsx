import React from 'react'
import type { Photo as PhotoData } from '@/types'

/** A picture from the company's site, never wider than its own size. */
export const Photo: React.FC<{ photo: PhotoData }> = ({ photo }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={photo.alt} className="photo" height={photo.height} loading="lazy" src={photo.url} style={{ maxWidth: `min(100%, ${photo.width}px)` }} width={photo.width} />
)
