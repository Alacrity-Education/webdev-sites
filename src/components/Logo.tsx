import React from 'react'

/** The company's published logo, redrawn as vector, without its motto line. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={119} src="/images/lactoha-sigla.svg" width={158} />
)
