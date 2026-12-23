import React from 'react'

/** The company's ladle and lettering, redrawn from its published logo. For light backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={1687} src="/turbonef.svg" width={3531} />
)
