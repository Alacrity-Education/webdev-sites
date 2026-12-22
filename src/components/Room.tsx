import React from 'react'

const Chair: React.FC<{ transform: string }> = ({ transform }) => (
  <g transform={transform}>
    <path d="M36 104L26 150M100 104L110 150" fill="none" stroke="#12294a" strokeLinecap="round" strokeWidth="7" />
    <path d="M10 1Q24 -4 29 12L42 66H102Q116 66 116 80V94Q116 106 104 106H34Q22 106 19 94L0 18Q-3 5 10 1Z" fill="#fff" />
    <path d="M58 42H110" stroke="#fff" strokeLinecap="round" strokeWidth="11" />
    <path d="M100 44V70" stroke="#fff" strokeLinecap="round" strokeWidth="9" />
  </g>
)

/**
 * Two chairs in the light of a small window, after the motto on Carmen Ragea's page:
 * "Soarele este de acord să treacă și prin ferestrele mici". The floor starts at 76% of
 * the height, where the floor in `.hero-room` starts too.
 */
export const Room: React.FC = () => (
  <svg aria-hidden="true" className="room" preserveAspectRatio="xMaxYMax meet" viewBox="0 0 720 600">
    <path d="M500 70H620V220L474 456H150Z" fill="#2f5a8c" />
    <path d="M150 456H474L400 548H58Z" fill="#f3b62f" />
    <path d="M312 456L229 548M105 501H438" fill="none" stroke="#1b3a61" strokeWidth="7" />
    <path d="M500 70H620V220H500Z" fill="#f3b62f" />
    <path d="M560 70V220M500 145H620" stroke="#1b3a61" strokeWidth="7" />
    <path d="M490 220H630" stroke="#fff" strokeLinecap="round" strokeWidth="10" />
    <Chair transform="translate(120 352)" />
    <Chair transform="translate(446 352) scale(-1 1)" />
  </svg>
)
