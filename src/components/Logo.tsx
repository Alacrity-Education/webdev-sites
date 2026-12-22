import React from 'react'

/** The company's logo, traced from its website; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={84} src={white ? '/logo-alb.svg' : '/logo.svg'} width={720} />
)
