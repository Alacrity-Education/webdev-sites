import React from 'react'
import { Heart } from './Heart'

/** The heart and the name of the centre, set in type. */
export const Brand: React.FC = () => (
  <span className="wordmark">
    <Heart />
    <span>
      <small>Centrul Medical</small> <strong>Popârlan</strong>
    </span>
  </span>
)
