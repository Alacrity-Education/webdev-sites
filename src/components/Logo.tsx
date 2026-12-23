import React from 'react'

/** The company's round mark (a road running to the horizon), redrawn from its website. The name beside it is text. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className="logo" height={544} src={white ? '/logo-alb.svg' : '/logo.svg'} width={544} />
)
