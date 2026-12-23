import React from 'react'

/** The company's logo: its mark and name in two lines for the bar, complete (with "Office solutions") in the footer. */
export const Logo: React.FC<{ full?: boolean }> = ({ full }) =>
  full ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="Best Copiers, Office solutions" className="logo-full" height={191} src="/sigla.svg" width={223} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="Best Copiers" className="logo" height={118} src="/sigla-antet.svg" width={424} />
  )
