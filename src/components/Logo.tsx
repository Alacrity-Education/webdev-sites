import React from 'react'

/** The company's published logo, redrawn as vector; its motto line is left out because it is unreadable this small. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={119} src="/images/lactoha-sigla.svg" width={158} />
)
