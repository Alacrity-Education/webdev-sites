import React from 'react'

/** The scorpion of the company's emblem, redrawn from its banner (public/scorpion.svg). Takes the text colour. */
export const Scorpion: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 116.6 122.8">
    <use href="/scorpion.svg#s" />
  </svg>
)

export const Logo: React.FC = () => (
  <span className="logo">
    <Scorpion />
    <span>Scorpion Security</span>
  </span>
)
