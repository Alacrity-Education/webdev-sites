import React from 'react'
import type { Clinic } from '@/types'

export const Address: React.FC<{ address: Clinic['address'] }> = ({ address }) => (
  <address>
    {address.lines.map((l) => (
      <span className="line" key={l}>
        {l.replace(/(nr\.|sc\.|Str\.|Sector) /g, '$1 ')}
      </span>
    ))}
  </address>
)

export const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada Witing 28, Sector 1, București')}`
