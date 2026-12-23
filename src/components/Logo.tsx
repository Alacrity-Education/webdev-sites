import React from 'react'

/** The company's logo, traced from its published picture. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={119} src="/classimed.svg" width={394} />
)
