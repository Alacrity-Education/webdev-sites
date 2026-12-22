import React from 'react'
import type { Clinic } from '@/types'

export const Address: React.FC<{ address: Clinic['address'] }> = ({ address }) => (
  <address>
    {address.lines.map((l) => (
      <span className="line" key={l}>
        {l.replace(/(bloc|ap\.|Str\.) /g, '$1 ')}
      </span>
    ))}
  </address>
)

/** The address has a block but no street number, so the map can only find the street. */
export const STREET_MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada Arhitect Mincu, Focșani, Vrancea')}`
