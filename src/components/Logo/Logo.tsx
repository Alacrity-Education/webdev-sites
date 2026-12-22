import React from 'react'

/** The five petals of the institution's logo (traced from its photos) and its name as text. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width="1216" height="896" />
    <span>
      <b>Casa de Cultură</b> a Municipiului Tecuci
    </span>
  </span>
)
