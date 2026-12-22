import React from 'react'

/** The company's logo, traced from the banner of its website; the white one is for blue areas. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={1344} src={white ? '/pacific-alb.svg' : '/pacific.svg'} width={4000} />
)
