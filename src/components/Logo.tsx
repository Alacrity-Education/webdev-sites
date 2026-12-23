import React from 'react'

/** The company's logo in one flat colour; `light` for the dark footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={496} src={light ? '/iab-construct-alb.svg' : '/iab-construct.svg'} width={1724} />
)
