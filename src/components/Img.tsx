import React from 'react'
import type { Media } from '@/types'

/** A linked photo. `sizes` is needed only where the 480 px copy may be enough. */
export const Img: React.FC<{ m: Media; sizes?: string; focus?: string; eager?: boolean }> = ({ m, sizes, focus, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={m.alt}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={m.height}
    loading={eager ? undefined : 'lazy'}
    sizes={m.small && sizes}
    src={m.url}
    srcSet={m.small && sizes ? `${m.small} 480w, ${m.url} 800w` : undefined}
    style={focus ? { objectPosition: focus } : undefined}
    width={m.width}
  />
)
