import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media, linked from internationalplating.ro. */
export const Picture: React.FC<{ media: Media; lang: Lang; priority?: boolean }> = ({ media, lang, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={lang === 'en' ? media.altEn : media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
