import React from 'react'

/** The dome, tree and river of the association's logo, with its name set beside them. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/emblema.webp" width={360} height={163} alt="" />
    <span>
      <small>Grupul de Acțiune Locală</small>
      <strong>Valea Siretului de Sus</strong>
    </span>
  </span>
)

/** The logo's river: a thin blue crescent with the page colour under it. */
export const River: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`river ${className}`}
    viewBox="0 0 1440 100"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path className="river__bank" d="M0 92C420 34 760 34 1440 80V100H0Z" />
    <path className="river__water" d="M0 92C360-4 700-8 1440 80 760 34 420 34 0 92Z" />
  </svg>
)
