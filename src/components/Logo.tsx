import React from 'react'

/** The company's logo, traced from its own drawing. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={361} src="/images/imaculat-lukoserv.svg" width={1086} />
)
