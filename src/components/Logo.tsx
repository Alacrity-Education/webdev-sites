import React from 'react'

/** The letters of the federation's logo, traced into public/fonss.svg. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={77} src="/fonss.svg" width={251} />
)

/** The ring and cog inside the logo's O. Decoration for the first screen of inner pages. */
export const Ring: React.FC = () => (
  <svg aria-hidden="true" className="ring" viewBox="0 0 200 200">
    <circle cx="100" cy="100" fill="none" r="78" strokeWidth="44" />
    <circle cx="100" cy="100" fill="none" r="19" strokeWidth="15" />
    <circle className="ring-teeth" cx="100" cy="100" fill="none" r="28" strokeDasharray="6.5 6.07" strokeWidth="7" />
  </svg>
)
