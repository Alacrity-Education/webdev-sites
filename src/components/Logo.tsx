import React from 'react'

/** The company's published logo, redrawn as vectors, for the dark slate. On phones the name stands on two lines. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  <picture>
    <source height={196} media="(max-width: 30rem)" srcSet="/international-plating-compact.svg" width={1004} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={alt} className="logo" height={100} src="/international-plating.svg" width={1188} />
  </picture>
)
