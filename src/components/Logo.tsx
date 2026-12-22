import React from 'react'

/** The federation's logo, traced into public/romalimenta.svg; the white one is for the footer. */
export const Logo: React.FC<{ alt?: string; white?: boolean }> = ({ alt = '', white }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={100} src={white ? '/romalimenta-alb.svg' : '/romalimenta.svg'} width={159} />
)

/** The leaf that crosses the logo's A. Decoration for the first screen of inner pages. */
export const Leaf: React.FC = () => (
  <svg aria-hidden="true" className="leaf" viewBox="0 0 200 200">
    <path d="M4 196C4 80 80 4 196 4 196 120 120 196 4 196Z" />
    <path className="leaf-vein" d="M4 196 150 50M52 148V96M92 108V58M52 148H104M92 108H142" />
  </svg>
)
