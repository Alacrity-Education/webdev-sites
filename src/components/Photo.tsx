import React from 'react'
import type { Media } from '@/types'

/** A photograph linked from the firm's website. */
export const Photo: React.FC<{ media: Media; eager?: boolean }> = ({ media: m, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={m.alt}
    className="photo"
    decoding="async"
    height={m.height}
    loading={eager ? undefined : 'lazy'}
    src={m.url}
    width={m.width}
  />
)
