import React from 'react'
import type { Lang } from '@/i18n'
import type { Media } from '@/types'

/** A photo from content/media, linked from davidson.ro. */
export const Picture: React.FC<{ media: Media; lang: Lang; priority?: boolean; empty?: boolean }> = ({ media, lang, priority, empty }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={empty ? '' : lang === 'en' ? (media.altEn ?? media.alt) : media.alt}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)
