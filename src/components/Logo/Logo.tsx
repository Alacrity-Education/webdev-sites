import React from 'react'

import { LOGO_IASI, LOGO_MAIN } from './paths'

/** The institution's logo. Colours come from CSS: --logo-main and --logo-iasi. */
export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="230 225 5290 1490" aria-hidden="true" focusable="false">
    <g transform="translate(0 2000) scale(.1 -.1)" fillRule="evenodd">
      <path d={LOGO_MAIN} style={{ fill: 'var(--logo-main, #00577b)' }} />
      <path d={LOGO_IASI} style={{ fill: 'var(--logo-iasi, #5f6b70)' }} />
    </g>
  </svg>
)
