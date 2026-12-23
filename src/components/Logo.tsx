import React from 'react'

/** The company's word mark, redrawn as outlines (public/logo.svg). Takes the text colour. */
export const Logo: React.FC = () => (
  <svg aria-label="Texsistem.ro" className="logo" role="img" viewBox="0 0 721 79">
    <use href="/logo.svg#l" />
  </svg>
)
