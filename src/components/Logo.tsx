import React from 'react'

/** The cube from the company's logo, redrawn. The name beside it is text. */
export const Cube: React.FC = () => (
  <svg aria-hidden="true" className="cube" height="48" viewBox="0 0 86 84" width="49">
    <path d="M2 22 44 43v41L2 63z" fill="#fff" />
    <path d="M44 0 86 21 44 42 2 21z" fill="#f6b331" />
    <path d="M86 21v42L44 84V42z" fill="#f7941d" />
    <path d="M7.500 29.500 38 45v31l-9 2z" fill="#58595b" />
    <path d="M0 36.500 8 32l28 14-8 5z" fill="#a9abae" />
    <path d="m28 51 8-5v28l-8 4z" fill="#808285" />
    <path d="M0 36.500 28 51v27L0 64z" fill="#d2d3d5" />
  </svg>
)
