import React from 'react'

/** The company's logo, traced from the copy in its works list; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={292} src={white ? '/develtor-white.svg' : '/develtor.svg'} width={380} />
)
