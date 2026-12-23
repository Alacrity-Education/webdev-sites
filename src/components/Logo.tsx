import React from 'react'

/** The company's logo, traced from the header of its site. On phones the name stands on two lines. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  <picture>
    <source height={100} media="(max-width: 47.99rem)" srcSet="/vegetalstrateg-2.svg" width={290} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={alt} className="logo" height={100} src="/vegetalstrateg.svg" width={440} />
  </picture>
)
