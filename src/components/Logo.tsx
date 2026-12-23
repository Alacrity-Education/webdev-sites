import React from 'react'

/** The company's logo, enlarged from its published picture. `white` has white small text, for dark areas. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={187} src={white ? '/radiomed-alb.webp' : '/radiomed-sigla.webp'} width={760} />
)
