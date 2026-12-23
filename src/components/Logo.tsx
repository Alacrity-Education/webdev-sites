import React from 'react'

/** Traced from the company's logo. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = 'Agro Universal', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={70} src={light ? '/logo-alb.svg' : '/logo.svg'} width={222} />
)
