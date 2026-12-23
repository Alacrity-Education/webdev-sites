import React from 'react'

/** The company's logo, redrawn as vectors from its site; the white one is for the footer. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className="logo" height={392} src={white ? '/elis-conart-alb.svg' : '/elis-conart.svg'} width={796} />
)
