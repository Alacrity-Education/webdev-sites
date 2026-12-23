import React from 'react'

/** The company's triangle, redrawn from its logo, with the name set beside it. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={424} src="/energo-drobeta.svg" width={474} />
    <span>Energo Drobeta</span>
  </span>
)
