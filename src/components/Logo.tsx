import React from 'react'

/** The company's lettering, traced from the picture at the top of its own website, in the same blue. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={212} src="/midan-impex.svg" width={1323} />
)
