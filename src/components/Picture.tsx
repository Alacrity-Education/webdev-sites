import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo from content/media, linked from the company's own website and never shown larger than the original. */
export const Picture: React.FC<{ media: Media; lang?: Lang; eager?: boolean }> = ({ media, lang, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={(lang === 'en' && media.altEn) || media.alt}
    decoding="async"
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    src={media.url}
    style={media.ratio ? { aspectRatio: media.ratio, objectFit: 'cover' } : undefined}
    width={media.ratio ? Math.round(media.height * media.ratio) : media.width}
  />
)

const ratio = (m: Media) => m.ratio ?? m.width / m.height

/** Photos side by side at the same height, whatever their shape. */
export const PhotoRow: React.FC<{ photos: Media[]; lang?: Lang }> = ({ photos, lang }) => (
  <ul className="photo-row">
    {photos.map((m) => (
      <li key={m.id} style={{ flexGrow: ratio(m), flexBasis: `${ratio(m) * 10}rem`, maxWidth: `${ratio(m) * 28}rem` }}>
        <Picture lang={lang} media={m} />
      </li>
    ))}
  </ul>
)
