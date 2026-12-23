import React from 'react'

/** The firm's sign, redrawn: a drawing compass over two sheets of paper. Same shapes as public/favicon.svg. */
export const Mark: React.FC = () => (
  <svg aria-hidden="true" className="mark" height="58" viewBox="0 0 98 118" width="48">
    <g fill="#f8ce8d">
      <path d="M2 21 50 12 66 21 80 46 53 56 12 51Z" />
      <path d="M3 65 31 51 60 61 82 55 95 81 33 115 36 108 27 110 30 104 19 104Z" />
    </g>
    <g fill="none" stroke="#231c0c" strokeLinecap="round" strokeLinejoin="round">
      <path d="M34 53Q46 64 66 62" strokeWidth="4" />
      <path d="M57 17 59 107" strokeWidth="2.5" />
      <path d="M56 26 58 84" strokeWidth="6" />
      <path d="M56 24 22 77" strokeWidth="6" />
      <path d="M22 77 15 88" strokeWidth="2.5" />
    </g>
    <path d="M57 4V17" stroke="#b5341f" strokeLinecap="round" strokeWidth="6" />
    <circle cx="57" cy="62" fill="#b5341f" r="4.5" stroke="#231c0c" strokeWidth="2" />
  </svg>
)
