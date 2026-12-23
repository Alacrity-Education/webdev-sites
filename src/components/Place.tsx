import React from 'react'
import type { Clinic } from '@/types'

export const Address: React.FC<{ address: Clinic['address'] }> = ({ address }) => (
  <address>
    {address.lines.map((l) => (
      <span className="line" key={l}>
        {l.replace(/(Str\.|nr\.|C\.A\.) /g, '$1 ')}
      </span>
    ))}
  </address>
)

/** A search for the address: the clinic publishes no exact map point. */
export const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada C.A. Rosetti 11, Roman, Neamț')}`
