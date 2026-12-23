import React from 'react'

/** The company's logo, traced from its published picture. `white` is for the dark green footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={102} src={white ? '/condor-camp-alb.svg' : '/condor-camp.svg'} width={376} />
)
