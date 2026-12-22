import React from 'react'
import type { Lab } from '@/types'

export const Address: React.FC<{ address: Lab['address'] }> = ({ address }) => (
  <address>
    {address.lines.map((l) => (
      <span className="line" key={l}>
        {l.replace('nr. ', 'nr.\u00a0')}
      </span>
    ))}
    <span className="line near">({address.near})</span>
  </address>
)

/** No coordinates are published, so directions go by address. */
export const directions = ({ lines }: Lab['address']) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(lines.join(', '))}`
