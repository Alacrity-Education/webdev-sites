import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media, linked from nokiplast.ro. Product renders are shown whole, on white. */
export const Picture: React.FC<{ media: Media; lang: Lang; className?: string; priority?: boolean; focus?: string }> = ({ media, lang, className = '', priority, focus }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={lang === 'hu' ? media.altHu : media.alt}
    className={`${media.fit === 'contain' ? 'contain ' : ''}${className}`.trim() || undefined}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
