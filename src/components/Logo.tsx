import React from 'react'

/** The company's published logo, traced from the header of primalact.ro; white for dark backgrounds. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={958} src={white ? '/images/sigla-alba.svg' : '/images/sigla.svg'} width={2559} />
)
