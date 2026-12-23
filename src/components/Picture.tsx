import React from 'react'
import type { Lang, Media } from '@/types'

export const Picture: React.FC<{ media: Media; lang: Lang; priority?: boolean; className?: string }> = ({ media, lang, priority, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={lang === 'en' ? media.altEn : media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={media.focus ? { objectPosition: media.focus } : undefined}
    width={media.width}
  />
)
