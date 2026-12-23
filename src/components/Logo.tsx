import React from 'react'

/** The company's logo, redrawn as a vector. `light` has white lettering, for the dark footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={64} src={light ? '/livco-alb.svg' : '/livco.svg'} width={219} />
)
