import React from 'react'

/** The company's logo, redrawn as vector shapes; `light` for the dark footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={81} src={light ? '/beninstal-alb.svg' : '/beninstal.svg'} width={398} />
)
