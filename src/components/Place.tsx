import React from 'react'
import type { Clinic } from '@/types'
import { tel } from '@/utilities/phone'

export const Address: React.FC<{ address: Clinic['address'] }> = ({ address }) => (
  <address>
    {address.lines.map((l) => (
      <span className="line" key={l}>
        {l.replace(/(Str\.|sector) /g, '$1\u00a0').replace(/ (?=\d)/g, '\u00a0')}
      </span>
    ))}
  </address>
)

export const Phones: React.FC<{ contact: Clinic['contact'] }> = ({ contact }) => (
  <>
    {[contact.phone, contact.mobile].map((p) => (
      <a className="phone" href={tel(p)} key={p}>
        {p.replace(/ /g, '\u00a0')}
      </a>
    ))}
  </>
)

export const directions = ([lat, lon]: Clinic['address']['point']) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat}%2C${lon}`
