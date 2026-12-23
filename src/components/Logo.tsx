import React from 'react'

/** The plug at the end of the cable, pointing left. The cable leaves it at (315, 296). */
export const PLUG = 'M108 237Q108 205 140 205H188Q240 205 268 262L315 276V316L268 330Q240 385 188 385H140Q108 385 108 353Z'

/** The company's logo, redrawn from the one on its website: a plug whose cable writes "AP". */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="44" viewBox="0 0 916 498" width="81">
      <path d={PLUG} fill="currentColor" />
      <path
        d="M24 248H108M24 338H108"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="30"
      />
      <path
        d="M310 296H758A138 138 0 0 0 758 20H690V450Q690 477 672 477Q657 477 650 456L487 22L312 477"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="38"
      />
    </svg>
    <span className="logo-text">
      <span className="logo-name">Alliance Power</span>
      <span className="logo-line">consultanță, proiectare, execuție</span>
    </span>
  </span>
)
