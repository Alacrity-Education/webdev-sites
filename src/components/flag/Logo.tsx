import React from 'react'

/** The association's own emblem with its short name beside it. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo-flag.webp" width={214} height={199} alt="" />
    <span>
      <strong>FLAG Dobrogea Sud</strong>
      <small>Asociația Grup Local</small>
    </span>
  </span>
)

/** The fish from the emblem as one flat drawing; it swims at the edge of the page titles. */
export const Fish: React.FC = () => (
  <svg className="fish" viewBox="100 160 840 460" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="30">
      <path d="M118 505C190 480 245 440 295 395C370 300 480 252 600 252C720 252 830 305 905 395C830 485 720 538 600 538C480 538 370 490 295 395C245 350 190 310 118 285" />
      <path d="M748 290C692 350 692 440 748 500" />
    </g>
    <g fill="currentColor">
      <path d="M484 176 622 246 520 252ZM565 600 584 546 624 542ZM168 355 262 395 168 437 190 395Z" />
      <ellipse cx="803" cy="395" rx="23" ry="16" />
    </g>
  </svg>
)
