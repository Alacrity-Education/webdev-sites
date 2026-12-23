import React from 'react'
import type { Lang, Media } from '@/types'

/** A photo linked from the firm's website, never wider than the original. */
export const Photo: React.FC<{ media: Media; lang: Lang }> = ({ media: m, lang }) => (
  <figure style={{ '--ratio': m.width / m.height, '--w': `${m.width}px` } as React.CSSProperties}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={lang === 'en' ? m.altEn : m.alt}
      decoding="async"
      height={m.height}
      loading="lazy"
      src={m.url}
      width={m.width}
    />
    {m.caption && <figcaption>{m.caption[lang]}</figcaption>}
  </figure>
)

/** Photos of different shapes in one row, all of the same height. */
export const PhotoRow: React.FC<{ photos: Media[]; lang: Lang }> = ({ photos, lang }) => (
  <div
    className="photo-row"
    style={{
      // No photo larger than its original: the lowest one sets the height of the row.
      maxWidth: `calc(${Math.round(
        Math.min(...photos.map((m) => m.height)) *
          photos.reduce((sum, m) => sum + m.width / m.height, 0),
      )}px + ${photos.length - 1} * var(--gap))`,
    }}
  >
    {photos.map((m) => (
      <Photo key={m.id} lang={lang} media={m} />
    ))}
  </div>
)
