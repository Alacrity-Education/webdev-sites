import React from 'react'

/** The college's logo, traced into public/sigla.svg; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={95} src={white ? '/sigla-alb.svg' : '/sigla.svg'} width={160} />
)
