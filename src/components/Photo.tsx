import React from 'react'
import type { Lang } from '@/i18n'
import type { Media } from '@/types'

/** A photo linked from the firm's site. The box hides the frame that is part of the picture. */
export const Photo: React.FC<{ photo: Media; lang: Lang }> = ({ photo, lang }) => (
  <div className="photo" style={{ maxWidth: `${Math.round(photo.width * 1.25)}px` }}>
    <img alt={lang === 'en' ? photo.altEn : photo.alt} height={photo.height} loading="lazy" src={photo.url} width={photo.width} />
  </div>
)
