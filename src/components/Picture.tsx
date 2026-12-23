import React from 'react'
import type { Media } from '@/types'

/** A photo linked from the company's own site, with the smaller copies that site offers. */
export const Picture: React.FC<{ media: Media; sizes: string; priority?: boolean; className?: string }> = ({ media: m, sizes, priority, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={m.alt}
    className={className}
    data-fit={m.fit}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={m.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={m.variants && sizes}
    src={m.url}
    srcSet={m.variants && [...m.variants, m].map((v) => `${v.url} ${v.width}w`).join(', ')}
    style={m.focus ? { objectPosition: m.focus } : undefined}
    width={m.width}
  />
)
