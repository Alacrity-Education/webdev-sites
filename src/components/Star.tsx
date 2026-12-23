import React from 'react'

/** The star of the logo, as a plain shape. */
export const Star: React.FC<{ className?: string }> = ({ className = 'star' }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
    <path d="M12 1.6l3.1 7 7.6.7-5.700 5.100 1.700 7.500L12 18l-6.700 3.900 1.700-7.500L1.300 9.300l7.600-.7z" fill="currentColor" />
  </svg>
)
