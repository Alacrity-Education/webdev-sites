import React from 'react'

/** The firm's name beside the half-oval of its logo. Our simplified drawing, not the original file. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="44" viewBox="0 0 60 48" width="55">
      <path className="logo-a" d="M0 48C0 19 12 0 28 0v48z" />
      <path className="logo-b" d="M32 48V0c16 0 28 19 28 48z" />
    </svg>
    <span>
      Corpsol <span className="logo-clean">Clean</span>
    </span>
  </span>
)
