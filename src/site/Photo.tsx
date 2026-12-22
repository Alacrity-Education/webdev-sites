import React from 'react'

import type { Img } from './types'

/** WordPress.com trimite o copie mai mică dacă adresa se termină cu `?w=`. */
export const sized = (m: Img, w: number) =>
  m.url.includes('.wordpress.com/') ? `${m.url}?w=${Math.min(w, m.width)}` : m.url

export const imgProps = (m: Img, sizes: string) => {
  const widths = [320, 480, 720, 960, 1200, 1600].filter((w) => w < m.width)
  const all = [...widths, Math.min(m.width, 1600)].filter((w, i, a) => a.indexOf(w) === i)
  return {
    src: sized(m, 960),
    srcSet: m.url.includes('.wordpress.com/') ? all.map((w) => `${sized(m, w)} ${w}w`).join(', ') : undefined,
    sizes,
    width: m.width,
    height: m.height,
  }
}

export const captionOf = (m: Img) =>
  [m.title, m.note, m.credit && `Foto: ${m.credit}`].filter(Boolean).join('. ')

/** Fotografie de pe site-ul muzeului, cu dimensiuni fixe ca să nu sară pagina la încărcare. */
export const Photo: React.FC<{
  media: Img
  sizes?: string
  className?: string
  caption?: boolean
  priority?: boolean
}> = ({ media, sizes = '(min-width: 60rem) 50vw, 100vw', className, caption, priority }) => (
  <figure className={className}>
    <img
      {...imgProps(media, sizes)}
      alt={media.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    />
    {caption && captionOf(media) && <figcaption>{captionOf(media)}</figcaption>}
  </figure>
)
