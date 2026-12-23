import React from 'react'
import type { Product } from '@/types'
import { BroomDrawing } from './BroomDrawing'

/** A product in the same frame everywhere. Small photos keep their size, so they stay sharp. */
export const Photo: React.FC<{ product: Product }> = ({ product: { image: m, drawing, fit } }) =>
  drawing ? (
    <figure className="photo photo-drawn">
      <BroomDrawing name={drawing} />
      <figcaption>Desen</figcaption>
    </figure>
  ) : (
    m && (
      <div className={fit ? `photo photo-full photo-${fit}` : 'photo'}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={m.alt} decoding="async" height={m.height} loading="lazy" src={m.url} width={m.width} />
      </div>
    )
  )
