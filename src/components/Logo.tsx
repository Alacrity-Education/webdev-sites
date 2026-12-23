import React from 'react'

/** The lettering of the company's logo, redrawn as outlines: green on white, white on the green footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={520} src={white ? '/logo-alb.svg' : '/logo.svg'} width={1468} />
)
