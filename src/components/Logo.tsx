import React from 'react'

/** The company's logo, redrawn as curves (public/logo.svg; logo-alb.svg on dark areas). */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Almaclima" className="logo" height="109" src={white ? '/logo-alb.svg' : '/logo.svg'} width="312" />
)
