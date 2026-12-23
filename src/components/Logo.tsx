import React from 'react'

/** The company's shield with the press, redrawn from its published logo, and the name beside it. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" className="shield" height={118} src={light ? '/scut-deschis.svg' : '/scut.svg'} width={146} />
    <span className="wordmark">Stahlpres</span>
  </>
)
