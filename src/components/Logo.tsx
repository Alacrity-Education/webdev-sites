import React from 'react'

/** The company's logo, traced from its published communiqué, with the name beside the excavator; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={1000} src={white ? '/tip-autoimpex-alb.svg' : '/tip-autoimpex.svg'} width={4650} />
)
