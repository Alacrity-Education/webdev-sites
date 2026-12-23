import React from 'react'

/** The company's logo, traced from its own artwork (public/images). */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Air Systems" className="logo" height={60} src={white ? '/images/logo-alb.svg' : '/images/logo.svg'} width={109} />
)
