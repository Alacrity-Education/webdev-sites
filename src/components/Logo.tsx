import React from 'react'

/** The company's logo, redrawn as SVG from the picture on its site. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={512} src="/romtehnic-construct.svg" width={1230} />
)
