import React from 'react'

/** The company's star and name, redrawn from its published banner; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={110} src={white ? '/blaustern-alb.svg' : '/blaustern.svg'} width={999} />
)
