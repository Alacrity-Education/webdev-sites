import React from 'react'

/** The shop's logo, traced from the published one. It takes the colour of the text around it. */
export const Logo: React.FC<{ label?: string }> = ({ label }) => (
  <svg aria-hidden={label ? undefined : true} aria-label={label} className="logo" role={label ? 'img' : undefined} viewBox="0 0 4240 1600">
    <use href="/sigla.svg#logo" />
  </svg>
)

/** The moustache of the logo on its own. */
export const Moustache: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="240 630 3860 960">
    <use href="/mustata.svg#m" />
  </svg>
)
