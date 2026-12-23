import React from 'react'

/** The company's logo, traced from its website. `white` is for the black footer. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Prim Decor" className="logo" height={230} src={white ? '/primdecor-alb.svg' : '/primdecor.svg'} width={242} />
)

/** Only the two red tiles with the letters: small enough for the bar, beside the name. */
export const Mark: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className="logo" height={182} src="/primdecor-semn.svg" width={204} />
)
