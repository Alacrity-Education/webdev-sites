import React from 'react'

/** The company's logo, traced. `onBlue` has white letters, as on the signs of its showrooms. */
export const Logo: React.FC<{ onBlue?: boolean }> = ({ onBlue }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Top Glass" className="logo" height={62} src={onBlue ? '/images/logo-alb.svg' : '/images/logo.svg'} width={372} />
)
