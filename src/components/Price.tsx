import React from 'react'
import type { Size } from '@/data/catalog'

export const Price: React.FC<{ size: Size }> = ({ size }) =>
  size.promo ? (
    <span className="price">
      <span className="sr">Preț vechi: </span>
      <s>{size.price}&nbsp;lei</s> <span className="sr">Preț promoțional: </span>
      <strong className="promo">{size.promo}&nbsp;lei</strong>
    </span>
  ) : (
    <span className="price">
      <strong>{size.price}&nbsp;lei</strong>
    </span>
  )
