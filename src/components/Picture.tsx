import React from 'react'
import type { Media } from '@/types'

/** A picture linked from the office's website. With `ratio` it is cut to that shape, from its middle. */
export const Picture: React.FC<{ media: Media; ratio?: string; eager?: boolean }> = ({ media: m, ratio, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={m.alt}
    className={`pic${m.drawing ? ' pic-drawing' : ''}`}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={m.height}
    loading={eager ? 'eager' : 'lazy'}
    src={m.url}
    style={ratio ? { aspectRatio: ratio } : undefined}
    width={m.width}
  />
)
