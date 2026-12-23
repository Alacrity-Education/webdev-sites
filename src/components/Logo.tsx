import React from 'react'

/** The company's logo, redrawn as a vector from the one on its site. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={78} src="/megaflex.svg" width={175} />
)
