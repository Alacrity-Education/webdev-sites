import React from 'react'

/** The company's logo, redrawn as vector from the 241 px copy on its site; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={330} src={white ? '/valtryp-white.svg' : '/valtryp.svg'} width={1072} />
)
