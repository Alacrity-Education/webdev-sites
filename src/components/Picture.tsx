import React from 'react'
import type { Lang, Media } from '@/types'

export const altOf = (m: Media, lang: Lang) => ({ ro: m.alt, hu: m.altHu, en: m.altEn })[lang]

/** A photo from content/media, linked from karpat-fa.ro. */
export const Picture: React.FC<{ media: Media; lang: Lang; priority?: boolean; focus?: string }> = ({ media, lang, priority, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={altOf(media, lang)}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
