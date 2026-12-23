import React from 'react'
import type { Lang, Media } from '@/types'

/** A picture from content/media, linked from the company's own site and shown at its own size. */
export const Picture: React.FC<{ media: Media; lang: Lang; className?: string }> = ({ media, lang, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={lang === 'ro' ? media.alt : media.altEn}
    className={className}
    decoding="async"
    height={media.height}
    loading="lazy"
    src={media.url}
    width={media.width}
  />
)
