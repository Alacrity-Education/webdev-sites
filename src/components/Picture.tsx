import React from 'react'
import type { Media, Rect } from '@/types'

export const areaOf = (m: Media): Rect => m.crop ?? { x: 0, y: 0, w: m.width, h: m.height }

/** A picture linked from the office's website. `crop` in the media file names the part to show:
 * the boards carry their text at the bottom, and the page gives that text itself. */
export const Picture: React.FC<{ media: Media; eager?: boolean }> = ({ media: m, eager }) => {
  const r = areaOf(m)
  const pc = (n: number) => `${+(n * 100).toFixed(3)}%`
  return (
    <span
      className={`pic${m.drawing ? ' pic-drawing' : ''}`}
      style={{ aspectRatio: `${r.w} / ${r.h}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={m.alt}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        height={m.height}
        loading={eager ? undefined : 'lazy'}
        src={m.url}
        style={{
          width: pc(m.width / r.w),
          height: pc(m.height / r.h),
          left: pc(-r.x / r.w),
          top: pc(-r.y / r.h),
        }}
        width={m.width}
      />
    </span>
  )
}
