import React from 'react'
import type { Photo } from '@/types'
import { joined } from './Md'

/** A photograph with the shape of the H in the logo: two opposite corners are cut round (see .leaf). */
export const Picture: React.FC<{ photo: Photo; sizes: string; caption?: string; eager?: boolean; className?: string }> = ({ photo, sizes, caption, eager, className = '' }) => (
  <figure className={`photo ${className}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={photo.alt}
      className="leaf"
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={photo.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={sizes}
      src={photo.url}
      srcSet={photo.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      style={{ objectPosition: photo.focus }}
      width={photo.width}
    />
    {caption && <figcaption>{joined(caption)}</figcaption>}
  </figure>
)
