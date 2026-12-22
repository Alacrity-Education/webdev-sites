import React from 'react'

/** Giugaru's engraved head from the institution's logo (traced), and its name as text. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width="45" height="56" />
    <span>
      Casa de Cultură <i>„Alexandru Giugaru”</i> Huși
    </span>
  </span>
)
