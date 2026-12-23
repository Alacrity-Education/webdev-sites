import React from 'react'

/** The farm's logo, redrawn as lines from its published picture; white on the olive footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={1104} src={white ? '/images/sigla-alb.svg' : '/images/sigla.svg'} width={6040} />
)
