import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo linked from the company's own website, with its caption. */
export const Photo: React.FC<{ media: Media; lang: Lang; eager?: boolean; caption?: boolean }> = ({ media, lang, eager, caption }) => (
  <figure>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={lang === 'en' ? media.altEn : media.alt}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={media.height}
      loading={eager ? 'eager' : 'lazy'}
      src={media.url}
      width={media.width}
    />
    {caption && <figcaption>{lang === 'en' ? media.captionEn : media.caption}</figcaption>}
  </figure>
)
