import React from 'react'

/** The company's logo, redrawn as vector. `light` is for the dark footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = 'Tera Impex', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={396} src={light ? '/tera-impex-alb.svg' : '/tera-impex.svg'} width={1024} />
)
