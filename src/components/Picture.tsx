import React from 'react'
import type { Media } from '@/types'

/** A photo from the company's site. The originals are small, so they are never shown larger than they are. */
export const Picture: React.FC<{ media: Media; className?: string; eager?: boolean; alt?: string }> = ({ media, className, eager, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt ?? media.alt} className={className} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
