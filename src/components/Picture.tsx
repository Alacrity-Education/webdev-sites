import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media: linked from the company's site, or our cropped copy. */
export const Picture: React.FC<{ media: Media; lang: Lang; priority?: boolean; focus?: string }> = ({ media, lang, priority, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={lang === 'en' ? media.altEn : media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
