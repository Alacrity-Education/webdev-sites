import React from 'react'

/** The company's badge, redrawn from the picture on its site. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  <img alt={alt} className="logo" height={832} src="/logo.svg" width={1376} />
)
