import React from 'react'

/** The company's logo, redrawn as a vector; `light` for dark areas. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={412} src={light ? '/interax-construct-alb.svg' : '/interax-construct.svg'} width={1650} />
)
