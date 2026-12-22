import React from 'react'

/** The company's lettering, redrawn from its published logo; cream and gold, for blue backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={310} src="/alfacon.svg" width={1040} />
)
