import React from 'react'
import type { Media, Rect } from '@/types'

/** The largest part of `area` with this width-to-height ratio, from its middle. */
const fit = (area: Rect, ratio?: number): Rect => {
  if (!ratio) return area
  const w = Math.min(area.w, area.h * ratio)
  const h = w / ratio
  return { x: area.x + (area.w - w) / 2, y: area.y + (area.h - h) / 2, w, h }
}

export const areaOf = (m: Media): Rect => m.crop ?? { x: 0, y: 0, w: m.width, h: m.height }

/**
 * A picture linked from the studio's website. Many files there have white margins; `crop` in the
 * media file names the part to show, so the margins disappear without a changed copy.
 */
export const Picture: React.FC<{ media: Media; ratio?: number; crop?: Rect; sizes?: string; className?: string }> = ({
  media: m,
  ratio,
  crop,
  sizes = '(min-width: 64rem) 25rem, (min-width: 36rem) 50vw, 100vw',
  className,
}) => {
  const r = fit(crop ?? areaOf(m), ratio)
  const pc = (n: number) => `${+(n * 100).toFixed(3)}%`
  return (
    <span className={`pic${m.drawing ? ' pic-drawing' : ''}${className ? ` ${className}` : ''}`} style={{ aspectRatio: `${r.w} / ${r.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={m.alt}
        decoding="async"
        height={m.height}
        loading="lazy"
        sizes={m.variants ? sizes : undefined}
        src={m.url}
        srcSet={m.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
        style={{ width: pc(m.width / r.w), height: pc(m.height / r.h), left: pc(-r.x / r.w), top: pc(-r.y / r.h) }}
        width={m.width}
      />
    </span>
  )
}
