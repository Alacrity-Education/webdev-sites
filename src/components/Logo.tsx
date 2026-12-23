import React from 'react'

/** The company's logo, redrawn from the picture on its site. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  <img alt={alt} className="logo" height={565} src="/logo.svg" width={1490} />
)
