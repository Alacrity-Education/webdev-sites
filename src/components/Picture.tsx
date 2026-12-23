import React from 'react'
import type { Lang, Media } from '@/types'

/** A picture from content/media. */
export const Picture: React.FC<{ media: Media; lang: Lang; eager?: boolean }> = ({ media, lang, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={lang === 'ro' ? media.alt : media.altEn} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
