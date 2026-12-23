import React from 'react'

/** The company's logo, redrawn as a vector. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = 'Motoland Romania', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={76} src={white ? '/motoland-alb.svg' : '/motoland.svg'} width={296} />
)
