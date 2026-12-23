import React from 'react'

/** The company's logo, redrawn from its published picture. `white` is for dark areas. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={72} src={white ? '/sentinel-alb.svg' : '/sentinel.svg'} width={130} />
)
