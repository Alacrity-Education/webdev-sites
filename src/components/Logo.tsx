import React from 'react'

/** The company's name as written on its own header. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = 'Oftamedica SRL', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={34} src={white ? '/oftamedica-logo-alb.svg' : '/oftamedica-logo.svg'} width={349} />
)
