import React from 'react'

/** The company's logo, traced from its published file; `light` for the dark footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={74} src={light ? '/betmobil-alb.svg' : '/betmobil.svg'} width={465} />
)
