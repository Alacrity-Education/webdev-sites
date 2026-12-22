import React from 'react'

/** The scales from the bar's seal, redrawn as plain lines. */
export const Scales: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 200 170"
    fill="none"
    stroke="currentColor"
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M100 22v132M66 160h68M40 44c22 10 38 4 60-8 22 12 38 18 60 8"/>
    <circle cx="100" cy="18" r="6" fill="currentColor"/>
    <path d="M40 44 16 104M40 44l24 60M160 44l-24 60M160 44l24 60"/>
    <path d="M12 104h56a28 20 0 0 1-56 0zM132 104h56a28 20 0 0 1-56 0z" fill="currentColor"/>
  </svg>
)
