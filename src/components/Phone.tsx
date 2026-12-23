import React from 'react'
import type { Line } from '@/types'

export const Phone: React.FC<{ line: Line }> = ({ line }) => (
  <a className="nowrap" href={`tel:${line.href}`}>
    {line.number}
  </a>
)
