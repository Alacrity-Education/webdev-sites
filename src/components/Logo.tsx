import React from 'react'

/** The company's logo, redrawn from its 207 px original; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={32} src={white ? '/agatex-alb.svg' : '/agatex.svg'} width={188} />
)
