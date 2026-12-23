import React from 'react'

/** The company's wordmark, redrawn from its price lists; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={94} src={white ? '/vt-trading-alb.svg' : '/vt-trading.svg'} width={326} />
)
