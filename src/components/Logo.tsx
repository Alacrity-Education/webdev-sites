import React from 'react'

/** The company's logo, redrawn from its site: in one line for the bar, stacked as in the original for the footer. */
export const Logo: React.FC<{ stacked?: boolean }> = ({ stacked }) =>
  stacked ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="Stil Euro Construct" className="logo-stacked" height={154} src="/stil-euro-construct-emblema.svg" width={363} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" className="logo" height={100} src="/stil-euro-construct.svg" width={531} />
  )
