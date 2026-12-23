import React from 'react'
import type { Media } from '@/types'

/** A photo from content/media, linked from beninstal.ro in the two sizes published there. */
export const Picture: React.FC<{ media: Media; focus?: string; sizes?: string }> = ({ media, focus, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    height={media.height}
    loading="lazy"
    sizes={media.srcSet ? sizes : undefined}
    src={media.url}
    srcSet={media.srcSet}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
