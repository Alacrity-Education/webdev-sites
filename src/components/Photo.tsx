import React from 'react'
import type { Media } from '@/types'

export const Photo: React.FC<{
  image: Media
  sizes: string
  className?: string
  eager?: boolean
}> = ({ image, sizes, className, eager }) => (
  <img
    alt={image.alt}
    className={className}
    height={image.height}
    loading={eager ? undefined : 'lazy'}
    sizes={image.variants && sizes}
    src={image.url}
    srcSet={image.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    width={image.width}
  />
)
