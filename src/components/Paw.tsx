import React from 'react'

/** The clinic's paw, which marks its two addresses and the ambulance. */
export const Paw: React.FC<{ className?: string }> = ({ className = 'paw' }) => (
  <svg aria-hidden="true" className={className} fill="currentColor" viewBox="2 1 58 61">
    <path d="M33 32c9 0 19 13 19 22 0 6-6 8-19 8s-19-2-19-8c0-9 10-22 19-22z" />
    <ellipse cx="10.500" cy="26" rx="8" ry="10" transform="rotate(-22 10.500 26)" />
    <ellipse cx="29" cy="13" rx="9" ry="11.500" transform="rotate(-4 29 13)" />
    <ellipse cx="51" cy="21" rx="8.500" ry="10.500" transform="rotate(20 51 21)" />
  </svg>
)
