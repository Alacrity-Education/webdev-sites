import React from 'react'

/** The upper stroke of the logo: a long rise, a ridge near the right end, a short fall. Tops the navy areas. */
export const Roof: React.FC = () => (
  <svg aria-hidden="true" className="roof" preserveAspectRatio="none" viewBox="0 0 1000 100">
    <path d="M0 76 885 0 1000 100H0Z" fill="var(--orange)" />
    <path d="M0 90 882 14 981 100H0Z" fill="var(--navy)" />
  </svg>
)
