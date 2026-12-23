import React from 'react'

/** The company's logo, redrawn as a vector from its published picture. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={684} src="/portages.svg" width={2664} />
)
