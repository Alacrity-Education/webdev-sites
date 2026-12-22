import React from 'react'

/** The company's logo, traced from its published picture; the white one is for dark backgrounds. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={127} src={white ? '/gtm-expres-alb.svg' : '/gtm-expres.svg'} width={1000} />
)
