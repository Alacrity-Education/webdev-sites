import React from 'react'
import type { Media, Rect } from '@/types'

export const areaOf = (m: Media): Rect => m.crop ?? { x: 0, y: 0, w: m.width, h: m.height }

/** A picture, most of them linked from the office's website. `crop` in the media file names the
 * part to show, so black side bars disappear without a changed copy. */
export const Picture: React.FC<{ media: Media; sizes?: string; eager?: boolean }> = ({
  media: m,
  sizes = '(min-width: 48rem) 36rem, 100vw',
  eager,
}) => {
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
        height={m.height}
        loading={eager ? undefined : 'lazy'}
        sizes={m.variants ? sizes : undefined}
        src={m.url}
        srcSet={m.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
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
