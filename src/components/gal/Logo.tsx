import React from 'react'

/** The association's own round logo with its short name beside it. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo-gal.webp" width={192} height={192} alt="" />
    <span>
      <strong>GAL Siret-{'⁠'}Moldova</strong>
      <small>Grupul de Acțiune Locală</small>
    </span>
  </span>
)
