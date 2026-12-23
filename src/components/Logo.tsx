import React from 'react'

/** The three upright bars and the name from the company's banner, redrawn flat. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="36" viewBox="0 0 58 36" width="58">
      <path d="M0 0h18v36H0zM20 0h18v36H20zM40 0h18v36H40z" fill="currentColor" />
      <path d="M0 15h18v6H0zM20 15h18v6H20zM40 15h18v6H40z" fill="#a9b4ff" />
    </svg>
    <span className="wordmark">Patrol Exim</span>
  </span>
)
