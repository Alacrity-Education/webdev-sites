import React from 'react'
import type { Shot } from '@/types'

/** One round picture out of a linked strip, positioned with percentages so no copy of the file is needed. */
export const RoundPhoto: React.FC<{ shot: Shot; eager?: boolean }> = ({ shot: { round, alt }, eager }) => {
  const { image, cx, cy, r } = round
  const pct = (n: number) => `${((n / (2 * r)) * 100).toFixed(3)}%`
  return (
    <span className="round">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={alt}
        height={image.height}
        loading={eager ? 'eager' : 'lazy'}
        src={image.url}
        style={{ width: pct(image.width), left: pct(r - cx), top: pct(r - cy) }}
        width={image.width}
      />
    </span>
  )
}
