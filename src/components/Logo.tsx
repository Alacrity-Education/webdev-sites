import React from 'react'

/** The company's own logo, traced to curves from the picture on its site. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Onix Confort" className="logo" height={88} src={white ? '/images/logo-alb.svg' : '/images/logo.svg'} width={272} />
)
