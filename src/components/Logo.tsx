import React from 'react'

/** The company's logo, redrawn in one dark colour from its published picture. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={762} src="/euromacarale.svg" width={870} />
)
