import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media, linked from the company's own website and never shown larger than the original. */
export const Picture: React.FC<{ media: Media; lang: Lang; eager?: boolean }> = ({ media, lang, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={lang === 'en' ? media.altEn : media.alt}
    decoding="async"
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    src={media.url}
    width={media.width}
  />
)

/** The photos of a page: large ones one under the other, small ones in pairs. */
export const Photos: React.FC<{ photos: Media[]; lang: Lang }> = ({ photos, lang }) => (
  <ul className="photos">
    {photos.map((m, i) => (
      <li className={m.width > 200 ? 'wide' : undefined} key={m.id}>
        <Picture eager={i === 0} lang={lang} media={m} />
      </li>
    ))}
  </ul>
)
