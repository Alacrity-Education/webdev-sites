import React from 'react'

/** The wave from the foundation's banner. `side` stands upright beside a photo, `top` lies flat. */
export const Curve: React.FC<{ kind: 'side' | 'top' }> = ({ kind }) => (
  <svg className={`curve curve--${kind}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path
      d={kind === 'side' ? 'M0 0H70C100 30 0 60 45 100H0Z' : 'M0 100V45C30 0 60 105 100 25V100Z'}
      fill="currentColor"
    />
  </svg>
)
