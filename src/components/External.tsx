import React from 'react'

/** Marks a link that leaves this site. The text not in the page's language is hidden in globals.css. */
export const External: React.FC = () => (
  <span className="ext">
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
    <span className="sr only-ro"> (alt site)</span>
    <span className="sr only-en"> (external site)</span>
  </span>
)
