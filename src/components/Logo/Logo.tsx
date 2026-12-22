import React from 'react'

/** The three dancing figures from the institution's logo (traced), and its name as text. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={white ? '/sigla-alba.svg' : '/sigla.svg'} alt="" width="193" height="112" />
    <span>
      Casa Municipală <b>de Cultură Făgăraș</b>
    </span>
  </span>
)
