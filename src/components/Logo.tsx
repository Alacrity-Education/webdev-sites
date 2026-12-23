import React from 'react'

/** The company's logo, traced from its published picture; the white one is for the footer. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className="logo" height={1270} src={white ? '/hydras-alb.svg' : '/hydras.svg'} width={2540} />
)
