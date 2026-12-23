import React from 'react'
import type { Media } from '@/types'

/** A photo linked from oftamedica.ro. With `crop`, only a part of it is shown. */
export const Picture: React.FC<{ media: Media; decorative?: boolean }> = ({ media: m, decorative }) => (
  <span className={m.crop ? 'pic pic-crop' : 'pic'}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt={decorative ? '' : m.alt}
      decoding="async"
      height={m.height}
      loading="lazy"
      src={m.url}
      style={m.crop && { width: `${m.crop.width}%`, left: `${m.crop.left}%`, top: `${m.crop.top}%` }}
      width={m.width}
    />
  </span>
)
