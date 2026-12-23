import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media: our cropped copies, in several widths. */
export const Picture: React.FC<{ media: Media; lang: Lang; priority?: boolean; focus?: string; sizes: string }> = ({ media, lang, priority, focus, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt[lang]}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    sizes={sizes}
    src={media.url}
    srcSet={media.srcSet}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
