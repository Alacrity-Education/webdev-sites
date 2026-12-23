import React from 'react'
import { getLang } from '@/i18n/lang'
import type { Media } from '@/types'

/** A photo from content/media, linked from the company's own website and never shown larger than it is. */
export const Picture: React.FC<{ media: Media }> = ({ media }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={getLang() === 'en' ? (media.altEn ?? media.alt) : media.alt}
    decoding="async"
    height={media.height}
    loading="lazy"
    src={media.url}
    style={{ maxWidth: `min(100%, ${media.width}px)` }}
    width={media.width}
  />
)
