import React from 'react'
import type { Offer } from '@/types'
import { BrandLogo } from './BrandLogo'

/** The partners. Each logo is a window onto the one strip on the company's site. */
export const Brands: React.FC<Pick<Offer, 'brands' | 'logos'>> = ({ brands, logos }) => (
  <ul className="brands">
    {brands.map((b) => (
      <li key={b.name}>
        <BrandLogo at={b.logo} height={logos.height} name={b.name} src={logos.url} width={logos.width} />
        <strong>{b.name}</strong>
        <span>{b.detail}</span>
      </li>
    ))}
  </ul>
)
