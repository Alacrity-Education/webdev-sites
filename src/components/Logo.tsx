import React from 'react'

/** The company's emblem (public/logo.svg, traced from the one on its website) with the name beside it. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height="64" src="/logo.svg" width="64" />
    <span>
      Nico <span className="nb">Electro Service</span>
    </span>
  </span>
)
