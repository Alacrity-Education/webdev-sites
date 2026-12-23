import React from 'react'

/** The firm's name beside its emblem: a plant in a globe, held in cupped hands. Our simplified drawing, not the original file. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" height="46" viewBox="0 0 48 48" width="46">
      <circle className="logo-globe" cx="24" cy="19" r="17" />
      <path
        className="logo-plant"
        d="M24 32V20M24 25c-7 0-10-4-10-10 7 0 10 4 10 10zM24 20c0-6 3-10 10-10 0 6-3 10-10 10z"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <path className="logo-hands" d="M1 22c2 15 11 25 23 25s21-10 23-25c-6 1-8 6-10 10-3 5-7 7-13 7s-10-2-13-7c-2-4-4-9-10-10z" />
    </svg>
    <span>Farlil Com</span>
  </span>
)
