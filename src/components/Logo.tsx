import React from 'react'

/** The company's logo, traced from its published picture; in the colours of the sign on its building, or white for dark areas. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={214} src={white ? '/nokiplast-alb.svg' : '/nokiplast.svg'} width={800} />
)
