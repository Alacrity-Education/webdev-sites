import React from 'react'

/** A text mark until the company supplies its logo. The stripes repeat the colours of its own site icon. */
export const Logo: React.FC = () => (
  <span className="logo">
    ROGERA
    <span aria-hidden="true" className="stripes" />
  </span>
)
