import React from 'react'

/** The company's logo, redrawn flat from the one on its site, without the grey badge. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={82} src="/compugrafix.svg" width={295} />
)
