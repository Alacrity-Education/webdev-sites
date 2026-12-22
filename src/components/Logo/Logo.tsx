import React from 'react'

/** The association's logo, traced as SVG, with its full name beside it. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={light ? '/sigla-alb.svg' : '/sigla.svg'} alt="APCPR" width="483" height="342" />
    <span className="logo__name">
      Asociația Producătorilor
      <br />
      de Carne de Porc
      <br />
      din România
    </span>
  </span>
)
