import React from 'react'

/** The company's lettering and barcode, redrawn as a vector from its site. White, so it always stands on navy. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={135} src="/eurotag.svg" width={1920} />
)
