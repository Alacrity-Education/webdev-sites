import React from 'react'

/** The company's logo, redrawn as vectors in public/logo.svg. The letters take the text colour. */
export const Logo: React.FC = () => (
  <svg aria-label="Elinstal" className="logo" role="img" viewBox="8 40 826 310">
    <use href="/logo.svg#sigla" />
  </svg>
)

/** The arc of the logo alone. */
export const Arc: React.FC = () => (
  <svg aria-hidden="true" className="arc" viewBox="14 44 814 137">
    <path d="M14.700 179.300A715.300 715.300 0 0 1 826.700 169.300L804.700 171.300A724.700 724.700 0 0 0 34.700 178Z" fill="var(--red)" />
  </svg>
)
