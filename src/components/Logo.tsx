import React from 'react'

/** The company's mark and name, traced from its 2013 catalogue; the white lettering is for the footer. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="GeoConstruct" className="logo" height={912} src={white ? '/geoconstruct-alb.svg' : '/geoconstruct.svg'} width={3079} />
)
