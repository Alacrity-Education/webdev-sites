import React from 'react'

/** The association's own badge with its name beside it. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo-gal.webp" width={250} height={224} alt="" />
    <span>
      <strong>GAL Câmpia Brăilei</strong>
      <small>Grup de Acțiune Locală</small>
    </span>
  </span>
)
