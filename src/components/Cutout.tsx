import React from 'react'
import type { Model } from '@/types'

/**
 * The product alone, shown out of the company's card without changing the file:
 * the card is scaled and moved so the product fills the frame, and the rest is clipped.
 */
export const Cutout: React.FC<{ model: Model; alt: string; ratio?: number; pad?: number }> = ({ model, alt, ratio = 4 / 3, pad = 0.07 }) => {
  const { width: W, height: H, crop, url } = model
  const [x, y, w, h] = crop
  // The visible window, in pixels of the card: the product with a margin, in the shape of the frame.
  const vw = Math.max(w * (1 + 2 * pad), h * (1 + 2 * pad) * ratio)
  const vh = vw / ratio
  const pc = (n: number) => `${+(n * 100).toFixed(3)}%`
  const edge = 5
  const inset = [y - edge, W - x - w - edge, H - y - h - edge, x - edge].map((n, i) => pc(Math.max(0, n) / (i % 2 ? W : H)))
  return (
    <span className="cutout" style={{ aspectRatio: ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={alt}
        decoding="async"
        height={H}
        loading="lazy"
        src={url}
        style={{
          width: pc(W / vw),
          left: pc(((vw - w) / 2 - x) / vw),
          top: pc(((vh - h) / 2 - y) / vh),
          clipPath: `inset(${inset.join(' ')})`,
        }}
        width={W}
      />
    </span>
  )
}
