import React from 'react'

/** The company's wordmark: grey on white, white in the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={42} src={white ? '/cromix-logo-alb.svg' : '/cromix-logo.svg'} width={402} />
)
