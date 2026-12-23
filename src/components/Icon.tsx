import React from 'react'

/** Our own line drawings, one for each service. 48 × 48, drawn in the text colour. */
const ICONS = {
  explozive: (
    <>
      <path d="M9 20h9v22H9zM19.500 20h9v22h-9zM30 20h9v22h-9zM9 27h30M9 35h30" />
      <path d="M24 20v-4c0-5 4-7 9-6" />
      <path d="M37.500 9.500h4M36.500 5.500l2.500-3M36.500 13.500l2.500 3" />
    </>
  ),
  nucleare: (
    <>
      <ellipse cx="24" cy="24" rx="20" ry="7.500" />
      <ellipse cx="24" cy="24" rx="20" ry="7.500" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="20" ry="7.500" transform="rotate(120 24 24)" />
      <circle cx="24" cy="24" fill="currentColor" r="2.500" />
    </>
  ),
  precursori: (
    <>
      <path d="M17 5h14M20 5v13L8.500 38.500A3 3 0 0 0 11 43h26a3 3 0 0 0 2.500-4.500L28 18V5" />
      <path d="M14 30h20" />
      <path d="M21 36.500h.01M27.500 35.500h.01" strokeWidth="4" />
    </>
  ),
  motorina: (
    <>
      <path d="M9 43V9a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v34M5 43h28" />
      <path d="M14 11.500h10v8H14z" />
      <path d="M29 24h3.500a3 3 0 0 1 3 3v7a3.500 3.500 0 0 0 7 0V18.500L35 11" />
    </>
  ),
  arii: (
    <>
      <path d="M24 5.500 45 42H3z" />
      <path d="M21 24.500h-6.500v11H21M14.500 30h5.500M25.500 24.500l8 11M33.500 24.500l-8 11" />
    </>
  ),
  export: (
    <>
      <path d="M41.500 23A18 18 0 1 0 25 41.900" />
      <path d="M6 24h23M23.500 6c-10 10-10 26 0 36M23.500 6c4.500 4.500 7 10 7.400 16" />
      <path d="M29 36h14M37.500 30l6 6-6 6" />
    </>
  ),
  cursuri: (
    <>
      <path d="M24 12c-5-4-11-5-19-5v30c8 0 14 1 19 5 5-4 11-5 19-5V7c-8 0-14 1-19 5zM24 12v30" />
      <path d="M11 15.500c3 .2 5 .7 7.500 1.700M11 23.500c3 .2 5 .7 7.500 1.700M37 15.500c-3 .2-5 .7-7.500 1.700M37 23.500c-3 .2-5 .7-7.500 1.700" />
    </>
  ),
}

export type IconName = keyof typeof ICONS

export const Icon: React.FC<{ name: IconName }> = ({ name }) => (
  <svg aria-hidden="true" className="icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.200" viewBox="0 0 48 48">
    {ICONS[name]}
  </svg>
)
