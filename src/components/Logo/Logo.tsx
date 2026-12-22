import React from 'react'

/** The foundation's own logo: vector paths taken from its 2014 presentation, in the colours of its website. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="Fundația Sfânta Irina" width={194} height={60} />
  </span>
)
