import React from 'react'

/** The company's logo, traced from its catalogue. `light` is for the charcoal footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={56} src={light ? '/logo-light.svg' : '/logo.svg'} width={152} />
)
