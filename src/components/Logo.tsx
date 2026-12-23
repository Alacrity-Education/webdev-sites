import React from 'react'

/** The company's mark and name, redrawn from the header of its site; the white lettering is for the footer. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Autonom Construct" className="logo" height={580} src={white ? '/autonom-construct-alb.svg' : '/autonom-construct.svg'} width={3205} />
)
