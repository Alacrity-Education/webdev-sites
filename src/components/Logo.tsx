import React from 'react'

/** The firm's initials and name, redrawn from its published logo; the figure beside them is left out. */
export const Logo: React.FC = () => (
  <svg aria-label="Pit Abaza" className="logo" role="img" viewBox="10 30 676 565">
    <use className="logo-initials" href="/sigla.svg#initiale" />
    <use className="logo-text" href="/sigla.svg#nume" />
  </svg>
)
