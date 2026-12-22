import React from 'react'

/** The company's logo, traced from its published picture; one colour on the orange footer. */
export const Logo: React.FC<{ alt?: string; dark?: boolean }> = ({ alt = '', dark }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={271} src={dark ? '/verdinvest-negru.svg' : '/verdinvest.svg'} width={600} />
)
