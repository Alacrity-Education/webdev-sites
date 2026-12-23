import React from 'react'

/** The company's logo, traced from its published picture. `light` for dark areas. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={56} src={light ? '/just-consulting-alb.svg' : '/just-consulting.svg'} width={262} />
)
