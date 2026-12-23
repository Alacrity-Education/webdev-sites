import React from 'react'

/** The company's logo, redrawn from its published picture, with the sign beside the name. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={40} src="/romvalves.svg" width={282} />
)
