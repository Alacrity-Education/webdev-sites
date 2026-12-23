import React from 'react'
import type { Product } from '@/types'

/** A product in the same frame everywhere. Small photos keep their size, so they stay sharp. */
export const Photo: React.FC<{ product: Product }> = ({ product: { image: m, fit } }) => (
  <div className={fit ? `photo photo-full photo-${fit}` : 'photo'}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={m.alt} decoding="async" height={m.height} loading="lazy" src={m.url} width={m.width} />
  </div>
)
