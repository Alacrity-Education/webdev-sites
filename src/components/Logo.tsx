import React from 'react'

/** The company's eagle and lettering, redrawn from its logo (public/logo.svg). Both take the text colour. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" className="logo-eagle" viewBox="145 20 2170 1300">
      <use href="/logo.svg#vultur" />
    </svg>
    <svg aria-hidden="true" className="logo-name" viewBox="105 1400 2280 925">
      <use href="/logo.svg#nume" />
    </svg>
    <span className="sr">Godecto Protect</span>
  </span>
)
