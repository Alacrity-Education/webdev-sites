import React from 'react'

/** The leaves of the company's logo with its name set beside them. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" viewBox="145 135 705 910">
      <use href="/logo.svg#frunze" />
    </svg>
    <span>
      ECOROISCERT <small>ROMÂNIA</small>
    </span>
  </span>
)
