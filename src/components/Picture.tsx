import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media. The company's files have a white rim with rounded corners in the picture
 *  itself, so the frame crops a few pixels on every side (see .photo in globals.css). */
export const Picture: React.FC<{ media: Media; lang: Lang; whole?: boolean }> = ({ media, lang, whole }) => (
  <span className={whole ? 'photo whole' : 'photo'}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={lang === 'hu' ? media.altHu : media.alt} decoding="async" height={media.height} loading="lazy" src={media.url} style={media.focus ? { objectPosition: media.focus, scale: 1.04 } : undefined} width={media.width} />
  </span>
)
