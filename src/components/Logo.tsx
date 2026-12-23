import React from 'react'

/** The company's logo, redrawn from its published copy so it stays sharp; `light` has white letters. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={59} src={light ? '/images/sigla-delta-fish-alba.svg' : '/images/sigla-delta-fish.svg'} width={263} />
)
