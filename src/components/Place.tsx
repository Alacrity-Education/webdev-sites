import React from 'react'
import type { Clinic } from '@/types'

export const Address: React.FC<{ address: Clinic['address'] }> = ({ address }) => (
  <address>
    {address.lines.map((l) => (
      <span className="line" key={l}>
        {l.replace(/(nr\.|sc\.|et\.|ap\.|bl\.|Str\.) /g, '$1 ')}
      </span>
    ))}
  </address>
)
