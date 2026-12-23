import React from 'react'

/** The firm's mark: a thick crescent curling into a small ring, with the gap of the C on the right. */
export const Mark: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} height="40" viewBox="-3 -3 242 242" width="40">
    <g fill="currentColor">
      <path d="M0 118A118 118 0 0 1 235.5 107H157.4A80 80 0 0 0 0 118Z" />
      <path d="M154.7 128H231.3A77 77 0 0 1 78 118A39 39 0 0 0 154.7 128Z" />
    </g>
    <g fill="none" stroke="currentColor" strokeWidth="5">
      <path d="M0 118A118 118 0 0 0 235.5 128" />
      <path d="M78 118A39 39 0 0 1 154.7 107" />
    </g>
  </svg>
)
