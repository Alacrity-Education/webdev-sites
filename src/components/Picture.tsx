import React from 'react'
import type { Photo } from '@/types'

/** `sizes` is the width the picture takes on the page. */
export const Picture: React.FC<{ photo: Photo; sizes: string; className?: string; alt?: string }> = ({ photo, sizes, className, alt }) => (
  <img
    alt={alt ?? photo.alt}
    className={className}
    decoding="async"
    height={photo.height}
    loading="lazy"
    sizes={photo.variants && sizes}
    src={photo.url}
    srcSet={photo.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    width={photo.width}
  />
)
