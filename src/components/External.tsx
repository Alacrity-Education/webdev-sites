import React from 'react'

/** Marks a link that leaves this site. The spoken label comes from globals.css, in the page's language. */
export const External: React.FC = () => (
  <span className="ext">
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
    <span className="sr ext-label" />
  </span>
)
