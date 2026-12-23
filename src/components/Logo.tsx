import React from 'react'

/** The company's logo, redrawn from its published picture without the line about generators. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={312} src="/electroexim.svg" width={1044} />
)
