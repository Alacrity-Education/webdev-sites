import React from 'react'

/** The company's logo, taken as vector from its product leaflet; the light one, with the motto, is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) =>
  white ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} className="logo" height={722} src="/imcop-alb.svg" width={676} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} className="logo" height={465} src="/imcop.svg" width={673} />
  )
