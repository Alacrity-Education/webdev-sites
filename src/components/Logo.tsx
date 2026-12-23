import React from 'react'

/** The company's logo, linked from its own site at its own size. It is drawn for a white ground. */
export const Logo: React.FC<{ alt: string }> = ({ alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={48} src="https://ebactehnic.ro/templates/ja_mageia/images/red/logo.gif" width={219} />
)
