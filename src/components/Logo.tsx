import React from 'react'

/** The company's emblem (public/logo.svg) and its name, because the lettering in the band is too small to read here. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height="85" src="/logo.svg" width="121" />
    <span>Electro Tiron</span>
  </span>
)
