import React from 'react'

/** The company has no logo, only its name in type. The small green signal head is the one its website shows beside the headline. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="40" viewBox="0 0 18 40" width="18">
      <rect className="logo-head" height="40" rx="4" width="18" />
      <circle cx="9" cy="8.5" fill="#e8402c" r="4.6" />
      <circle cx="9" cy="20" fill="#f5b120" r="4.6" />
      <circle cx="9" cy="31.5" fill="#2fd39a" r="4.6" />
    </svg>
    <span>
      <b>Elproco</b> <small>Impex S.R.L.</small>
    </span>
  </span>
)
