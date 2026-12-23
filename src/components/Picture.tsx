import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media, linked from reacto.ro. The company's own photos are at most 800 px wide. */
export const Picture: React.FC<{ media: Media; lang: Lang; first?: boolean }> = ({ media, lang, first }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={(lang === 'hu' && media.altHu) || media.alt}
    decoding="async"
    fetchPriority={first ? 'high' : undefined}
    height={media.height}
    loading={first ? undefined : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
