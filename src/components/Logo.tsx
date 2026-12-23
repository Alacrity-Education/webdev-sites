import React from 'react'
import { Mark } from './Device'

/** The valve sign of the company's site beside its name, set in the site's own type. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  <span className="logo">
    <svg aria-hidden="true" height="44" viewBox="0 0 64 52" width="54">
      <Mark light={light} />
    </svg>
    <span>Moldo Tech</span>
  </span>
)
