import React from 'react'

/** The wave that cuts the logo in two, as a white band over the top of the photograph, with the blue of the
 *  title continued above it. The only motif of the site. */
export const Wave: React.FC = () => (
  <svg aria-hidden="true" className="wave" focusable="false" preserveAspectRatio="none" viewBox="0 0 1200 120">
    <path className="wave-above" d="M0-1H1200V46C1100 26 980 10 850 12 640 16 520 72 300 72 190 72 90 60 0 36Z" />
    <path d="M0 34C90 58 190 70 300 70 520 70 640 14 850 10 980 8 1100 24 1200 44V82C1100 62 990 48 870 50 660 54 540 112 320 112 200 112 90 100 0 76Z" fill="currentColor" />
  </svg>
)
