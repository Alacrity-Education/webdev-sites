import React from 'react'
import type { Offer } from '@/types'

/** The partners. Each logo is a window onto the one strip on the company's site. */
export const Brands: React.FC<Pick<Offer, 'brands' | 'logos'>> = ({ brands, logos }) => (
  <ul className="brands">
    {brands.map((b) => (
      <li key={b.name}>
        <span className="brand-logo">
          {b.logo ? (
            <img
              alt=""
              height={logos.height}
              src={logos.url}
              style={{ width: `${(logos.width / b.logo[1]) * 100}%`, left: `${(-b.logo[0] / b.logo[1]) * 100}%` }}
              width={logos.width}
            />
          ) : (
            // The company shows no logo for this partner: its name stands in plain type.
            <span aria-hidden="true" className="brand-word">
              {b.name}
            </span>
          )}
        </span>
        <strong>{b.name}</strong>
        <span>{b.detail}</span>
      </li>
    ))}
  </ul>
)
