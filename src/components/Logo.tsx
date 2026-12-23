import React from 'react'

/** The drop in the green disc with its white band, redrawn flat after the firm's logo. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="44" viewBox="0 0 100 100" width="44">
      <circle cx="50" cy="50" fill="#fff" r="50" />
      <path className="logo-disc" d="M50 0a50 50 0 0 1 48.5 38h-97A50 50 0 0 1 50 0zM1.5 62h97a50 50 0 0 1-97 0z" />
      <circle className="logo-ring" cx="50" cy="50" fill="none" r="48" strokeWidth="4" />
      <path className="logo-drop" d="M50 2c3 21 33 38 33 65a33 31 0 0 1-66 0C17 40 47 23 50 2z" />
    </svg>
    ENVIROTECH
  </span>
)
