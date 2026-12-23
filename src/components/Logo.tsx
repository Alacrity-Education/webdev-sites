import React from 'react'

/** The broken ring of the company's logo, red on the left and dark on the right, redrawn, with the name beside it.
 *  The dark half takes the colour of the text, so the same drawing works on the black footer. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="44" viewBox="3.5 3.5 57 57" width="44">
      <path d="M20.7 52.5A24 24 0 0 1 40.2 9.4" fill="none" stroke="var(--red-mark)" strokeWidth="8.5" />
      <path d="M46.5 12.8A24 24 0 0 1 43.3 52.5" fill="none" stroke="currentColor" strokeWidth="8.5" />
    </svg>
    <span className="logo-name">
      <b>AXA</b> <span>Int’l Construct</span>
    </span>
  </span>
)
