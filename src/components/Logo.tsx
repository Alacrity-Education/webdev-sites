import React from 'react'

/** The company's logo, redrawn from its website, with the name beside the triangle. White letters for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={98} src={white ? '/optimatic-white.svg' : '/optimatic.svg'} width={258} />
)
