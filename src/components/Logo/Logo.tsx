import React from 'react'

/** A roof over vertical slats, drawn from the building's façade. The institution publishes no logo. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={white ? '/sigla-alba.svg' : '/sigla.svg'} alt="" width="48" height="44" />
    <span>
      Casa de Cultură <b>„Liviu Rebreanu” Năsăud</b>
    </span>
  </span>
)
