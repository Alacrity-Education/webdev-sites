import React from 'react'

/** The company's logo, traced from its published picture. White and red, so it always stands on black. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={552} src="/quid.svg" width={1892} />
)
