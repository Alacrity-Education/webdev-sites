import React from 'react'

/** The company's lettering, traced from its logo. White: it always stands on the logo's red. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={750} src="/construct-bm.svg" width={4730} />
)
