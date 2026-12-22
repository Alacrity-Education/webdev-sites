import React from 'react'

/** The company's logo, redrawn from its published pictures; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={384} src={white ? '/buildeco-alb.svg' : '/buildeco.svg'} width={2148} />
)
