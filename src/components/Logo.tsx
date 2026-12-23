import React from 'react'

/** The company's logo, traced from the published file. `line` puts the name beside the monogram, for the bar;
 *  `full` is the published arrangement, with the slogan. */
export const Logo: React.FC<{ kind?: 'line' | 'full' }> = ({ kind = 'line' }) => (
  <svg
    aria-label={kind === 'full' ? 'Aidacris. Profilul casei tale!' : 'Aidacris'}
    className={`logo logo-${kind}`}
    fill="currentColor"
    role="img"
    viewBox={kind === 'full' ? '0 0 3616 3100' : '0 0 5600 1992'}
  >
    <use href={`/logo.svg#${kind}`} />
  </svg>
)
