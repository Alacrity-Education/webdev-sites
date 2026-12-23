import React from 'react'

/** The company's logo, redrawn as vectors in public/logo.svg. The grey part takes the text colour. */
export const Logo: React.FC = () => (
  <svg aria-label="Getinstal" className="logo" role="img" viewBox="0 0 1614 292">
    <use href="/logo.svg#sigla" />
  </svg>
)

/** Its flame and water drop alone. */
export const Mark: React.FC = () => (
  <svg aria-hidden="true" className="mark" viewBox="0 0 242 282">
    <use height="282" href="/logo.svg#semn" width="242" />
  </svg>
)
