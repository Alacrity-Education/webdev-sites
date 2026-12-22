import React from 'react'
import type { Phone } from '@/types'

export const Phones: React.FC<{ phones: Phone[] }> = ({ phones }) => (
  <p className="phones">
    {phones.map((p) => (
      <a href={p.href} key={p.href}>
        {p.label}
      </a>
    ))}
  </p>
)
