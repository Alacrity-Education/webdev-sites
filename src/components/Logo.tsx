import React from 'react'

/** The company's logo, redrawn from its website. `light` is for the dark footer. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="SAFI-STAR, puterea energiei" className="logo" height={48} src={light ? '/sigla-alb.svg' : '/sigla.svg'} width={175} />
)
