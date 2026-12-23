import React from 'react'
import type { Location } from '@/types'
import { tel } from '@/utilities/phone'

export const nb = (s: string) => s.replace(/ /g, ' ')

export const Address: React.FC<{ address: Location['address'] }> = ({ address }) => (
  <address>
    {address.lines.map((l) => (
      <span className="line" key={l}>
        {l.replace(/(Str\.|B-dul|bl\.|sector|nr\.) (?=\S)/g, '$1 ').replace(/-/g, '‑')}
      </span>
    ))}
  </address>
)

export const Phones: React.FC<{ phones: string[] }> = ({ phones }) => (
  <>
    {phones.map((p) => (
      <a className="phone" href={tel(p)} key={p}>
        {nb(p)}
      </a>
    ))}
  </>
)

export const mapLink = ([lat, lon]: Location['address']['point']) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat}%2C${lon}`
