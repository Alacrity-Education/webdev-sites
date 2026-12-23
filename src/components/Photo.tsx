import React from 'react'
import type { Lang } from '@/i18n'
import type { Media } from '@/types'

/** A small photo linked from the firm's site. The box hides the drawn frame that is part of the picture. */
export const Photo: React.FC<{ photo: Media; lang: Lang }> = ({ photo, lang }) => (
  <div className="photo">
    <img alt={lang === 'en' ? photo.altEn : photo.alt} height={photo.height} src={photo.url} width={photo.width} />
  </div>
)
