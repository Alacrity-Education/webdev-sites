import React from 'react'

/** Flame from the "O" of the sign; also in public/favicon.svg. */
const FLAME = 'M29 4C31 16 45 25 45 40C45 50 38 56 30 56C22 56 15 50 15 40C15 30 24 22 29 4Z'
const FLAME_IN = 'M31 24C31 32 37 36 37 44C37 50 34 53 30.5 53C27 53 24 50 24 44C24 37 30 33 31 24Z'

/** The company's shop sign, redrawn: white slanted letters over blue and red. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="48" viewBox="0 0 400 88" width="218">
      <path d="M0 0H400V88H0Z" fill="#fff" />
      <path className="logo-blue" d="M0 0H400V61H0Z" />
      <path className="logo-red" d="M0 65H400V88H0Z" />
      <g fill="#fff" fillRule="evenodd" className="logo-letters" transform="translate(26 14) skewX(-12)">
        <path d="M0 0H50V17H34V60H16V17H0Z" />
        <path d="M76 0H94Q115 0 115 21V39Q115 60 94 60H76Q55 60 55 39V21Q55 0 76 0Z" />
        <path d="M121 0H157Q176 0 176 20T157 40H139V60H121ZM139 15V26H153Q158 26 158 20.5T153 15Z" />
        <path d="M232 0V16H206Q198 16 198 24V36Q198 44 206 44H215V38H205V25H233V60H202Q180 60 180 38V22Q180 0 202 0Z" />
        <path d="M257 0H278L298 60H279L276 50H258L255 60H236ZM267 19L261.500 37H272.500Z" />
        <path d="M301 0H351V16L324 44H351V60H298V45L326 16H301Z" />
      </g>
      <g transform="translate(75 14)">
        <path className="logo-red" d={FLAME} />
        <path d={FLAME_IN} fill="#fff" />
      </g>
    </svg>
    <span className="sr">Topgaz</span>
  </span>
)
