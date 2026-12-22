import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media, linked from primalact.ro. */
export const Picture: React.FC<{ media: Media; lang: Lang; className?: string; priority?: boolean }> = ({ media, lang, className, priority }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={lang === 'en' ? (media.altEn ?? media.alt) : media.alt}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)

/** Small product photo on white, at about its real size. */
export const Packshot: React.FC<{ images?: Media[]; lang: Lang }> = ({ images, lang }) => (
  <div className="packshot">{images?.map((m) => <Picture key={m.id} lang={lang} media={m} />)}</div>
)
