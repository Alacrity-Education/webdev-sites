import React from 'react'
import type { Photo as PhotoData } from '@/types'

/** The company's pictures are small, so none is shown wider than its own size. */
export const Photo: React.FC<{ photo: PhotoData; eager?: boolean }> = ({ photo, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={photo.alt} className="photo" height={photo.height} loading={eager ? undefined : 'lazy'} src={photo.url} style={{ maxWidth: `min(100%, ${photo.width}px)` }} width={photo.width} />
)
