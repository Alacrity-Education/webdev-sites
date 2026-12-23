import React from 'react'

/** The company's logo, traced from its published picture: in one line for the header, as published for the dark footer. */
export const Logo: React.FC<{ alt?: string; dark?: boolean }> = ({ alt = '', dark }) =>
  dark ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} className="logo" height={112} src="/fpeduardo-inchis.svg" width={218} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} className="logo" height={86} src="/fpeduardo.svg" width={506} />
  )
