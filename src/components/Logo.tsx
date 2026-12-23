import React from 'react'

/** The company's logo, redrawn from its published picture. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={2675} src="/maltafina.svg" width={6340} />
)
