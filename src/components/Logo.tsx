import React from 'react'

/** The company's name as in its logo, redrawn; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={25} src={white ? '/roland-const-feher.svg' : '/roland-const.svg'} width={247} />
)
