import React from 'react'
import type { Lang, Media } from '@/types'

/** A photograph linked from the company's website. They are 940 px wide, so none is shown much larger. */
export const Picture: React.FC<{ media: Media; lang: Lang; eager?: boolean }> = ({ media, lang, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={lang === 'ro' ? media.alt : media.altEn} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
