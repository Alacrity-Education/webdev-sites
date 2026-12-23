import React from 'react'

/** The four-point star of the company's logo. */
export const Star: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className ? `star ${className}` : 'star'} viewBox="0 0 184 184">
    <path d="M92 0l15 77 77 15-77 15-15 77-15-77-77-15 77-15z" fill="currentColor" />
  </svg>
)
