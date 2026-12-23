import React from 'react'
import type { Lang, Photo as PhotoData } from '@/types'

/** The company's pictures are small, so none is shown wider than its own size. */
export const Photo: React.FC<{ photo: PhotoData; lang: Lang; className?: string; eager?: boolean }> = ({ photo, lang, className = 'photo', eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={lang === 'ro' ? photo.alt : photo.altEn}
    className={className}
    height={photo.height}
    loading={eager ? undefined : 'lazy'}
    src={photo.url}
    style={{ maxWidth: `min(100%, ${photo.width}px)` }}
    width={photo.width}
  />
)
