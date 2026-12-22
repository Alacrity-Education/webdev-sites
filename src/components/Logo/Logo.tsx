import React from 'react'

/** The CM emblem, traced from the logo on ucecom.ro, and the short name. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width={56} height={56} />
    <span>UCECOM</span>
  </span>
)
