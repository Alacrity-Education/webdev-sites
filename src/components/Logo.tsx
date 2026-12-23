import React from 'react'

/** The company's emblem, redrawn from its banner: an open frame with a lightning arrow. viewBox 0 0 60 78. */
export const Mark: React.FC<{ ink?: string; grey?: string; blue?: string }> = ({ ink = '#0b0b0c', grey = '#9c9ea2', blue = '#153eba' }) => (
  <>
    <path d="M0 27 7.5 19.5V69L0 77z" fill={ink} />
    <path d="M3 25 9.5 18.5H34L27.5 25z" fill={grey} />
    <path d="M9.5 71 3.500 77H51l6.500-6z" fill={grey} />
    <path d="M59.500 21.500V70L52.500 76V28.500z" fill={blue} />
    <path d="M52.700.800 55 3.200 38.200 18.500H58.200L50.500 26 36 39.700 38.500 49.500H25.500L31.500 34 33.800 37.200 46.500 25H29L30 22.300z" fill={blue} />
  </>
)

export const Logo: React.FC<{ reversed?: boolean }> = ({ reversed }) => (
  <span className="logo">
    <svg aria-hidden="true" height="52" viewBox="0 0 60 78" width="40">
      <Mark {...(reversed ? { ink: '#fff', grey: '#b9c6f2', blue: '#fff' } : {})} />
    </svg>
    <span className="logo-name">
      Topotrust <span>Construct</span>
    </span>
  </span>
)
