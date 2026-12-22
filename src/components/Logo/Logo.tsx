import React from 'react'

/** The foundation's emblem, traced (public/sigla.svg), and its name as text. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={light ? '/sigla-alb.svg' : '/sigla.svg'} alt="" width="480" height="450" />
    <span>
      <b>Fundația Serafim</b>
      România
    </span>
  </span>
)
