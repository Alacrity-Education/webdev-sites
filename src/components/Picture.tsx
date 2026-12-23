import React from 'react'
import type { Media } from '@/types'

/** `crop: "left"` leaves out the right edge of the photo. */
export const Picture: React.FC<{ media: Media; crop?: string }> = ({ media, crop }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    className={crop ? `crop-${crop}` : undefined}
    decoding="async"
    height={media.height}
    loading="lazy"
    src={media.url}
    width={media.width}
  />
)
