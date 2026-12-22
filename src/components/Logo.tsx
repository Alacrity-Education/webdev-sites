import React from 'react'

/** The company's logo, traced from its published picture. White: it always stands on the logo's navy. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={78} src="/messystech-alb.svg" width={304} />
)
