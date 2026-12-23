import React from 'react'
import type { Media } from '@/types'

type Props = { media: Media; eager?: boolean; style?: React.CSSProperties }

/** A whole photo from content/media, linked from alexinternational.ro. */
export const Photo: React.FC<Props> = ({ media, eager, style }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={media.height}
    loading={eager ? 'eager' : 'lazy'}
    src={media.url}
    style={style}
    width={media.width}
  />
)

const part = (m: Media) => m.crop ?? ([0, 0, m.width, m.height] as const)
/** Width by height of the part that is shown. */
export const ratioOf = (m: Media) => +(part(m)[2] / part(m)[3]).toFixed(4)

/** The photo's `crop`, filling a box of the given ratio (its own by default). */
export const Picture: React.FC<Props & { ratio?: number }> = ({ media, eager, ratio = ratioOf(media) }) => {
  let [x, y, w, h] = part(media)
  if (w / h > ratio) {
    x += (w - h * ratio) / 2
    w = h * ratio
  } else {
    y += (h - w / ratio) / 2
    h = w / ratio
  }
  const pc = (n: number) => `${+(n * 100).toFixed(3)}%`
  return (
    <span className="crop" style={{ aspectRatio: ratio }}>
      <Photo
        eager={eager}
        media={media}
        style={{ left: pc(-x / w), top: pc(-y / h), width: pc(media.width / w), height: pc(media.height / h) }}
      />
    </span>
  )
}
