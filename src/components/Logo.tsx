import React from 'react'

/** The company's logo, traced from its published picture; its letters are white, so it always stands on black.
 *  `wide` puts the name beside the arrow, for the header. */
export const Logo: React.FC<{ alt?: string; wide?: boolean }> = ({ alt = '', wide }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={wide ? 92 : 117} src={wide ? '/impal-logo-lat.svg' : '/impal-logo.svg'} width={wide ? 236 : 93} />
)
