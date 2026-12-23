import React from 'react'
import type { Lang, Media } from '@/types'

/** A photograph linked from the company's website. The originals are small prints, so none is shown
 *  larger than it is (max-width in the stylesheet, width here). */
export const Picture: React.FC<{ media: Media; lang: Lang; eager?: boolean }> = ({ media, lang, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={lang === 'ro' ? media.alt : media.altEn} decoding="async" height={media.height} loading={eager ? 'eager' : 'lazy'} src={media.url} width={media.width} />
)
