import React from 'react'

/** The company's logo, redrawn as a vector. globals.css carries its red band on to the left edge of the screen. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={120} src="/logo.svg" width={515} />
)
