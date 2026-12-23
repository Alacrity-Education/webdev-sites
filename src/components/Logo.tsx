import React from 'react'

/** The company's logo, redrawn from its published picture; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={157} src={white ? '/abc-transerv-alb.svg' : '/abc-transerv.svg'} width={1516} />
)
