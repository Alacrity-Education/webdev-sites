import React from 'react'

/** The steam over the "o" of the logo: the only ornament of the site. */
export const Steam: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="7" viewBox="0 0 90 70">
    <path d="M22 66c-14-15 12-22 0-42" />
    <path d="M46 66c-20-20 18-32 2-62" />
    <path d="M70 66c-14-15 12-22 0-42" />
  </svg>
)
