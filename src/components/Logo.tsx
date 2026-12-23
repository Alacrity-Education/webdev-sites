import React from 'react'

/** The ring sign of the company, traced from its own letterhead. */
export const Mark: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 1109 1090">
    <use href="/logo.svg#semn" />
  </svg>
)

export const Logo: React.FC = () => (
  <span className="logo">
    <Mark />
    <span>AEROQ</span>
  </span>
)
