import React from 'react'

/** The company's logo, traced from its 121 px original; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={452} src={white ? '/picoral-alb.svg' : '/picoral.svg'} width={664} />
)
