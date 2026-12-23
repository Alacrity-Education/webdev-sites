import React from 'react'

/** The company's logo, traced from the picture it publishes; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={77} src={white ? '/wegland-alpin-alb.svg' : '/wegland-alpin.svg'} width={200} />
)
