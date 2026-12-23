import React from 'react'

const Chair: React.FC<{ transform: string }> = ({ transform }) => (
  <g transform={transform}>
    <path d="M36 104L26 150M100 104L110 150" fill="none" stroke="#12294a" strokeLinecap="round" strokeWidth="7" />
    <path d="M10 1Q24 -4 29 12L42 66H102Q116 66 116 80V94Q116 106 104 106H34Q22 106 19 94L0 18Q-3 5 10 1Z" fill="#1b3a61" />
    <path d="M58 42H110" stroke="#1b3a61" strokeLinecap="round" strokeWidth="11" />
    <path d="M100 44V70" stroke="#1b3a61" strokeLinecap="round" strokeWidth="9" />
  </g>
)

/**
 * A wide strip of a bright room: two chairs in the light of a small window, after the motto on Carmen
 * Ragea's page, "Soarele este de acord să treacă și prin ferestrele mici". Its wall has the colour of the
 * panel above it. Phones see the middle of the strip, so chairs and window stay within x 420 to 1030.
 */
export const Room: React.FC = () => (
  <svg aria-hidden="true" className="room" preserveAspectRatio="xMidYMax slice" viewBox="0 0 1440 400">
    <path d="M0 290H1440V400H0Z" fill="#d5e1ee" />
    <path d="M890 24H1000V150L858 290H522Z" fill="#fdf0c8" />
    <path d="M522 290H858L776 376H424Z" fill="#f3b62f" />
    <path d="M690 290L600 376M473 333H817" fill="none" stroke="#d5e1ee" strokeWidth="7" />
    <path d="M890 24H1000V150H890Z" fill="#f3b62f" stroke="#1b3a61" strokeWidth="8" />
    <path d="M945 24V150M890 87H1000" stroke="#1b3a61" strokeWidth="7" />
    <path d="M876 154H1014" stroke="#1b3a61" strokeLinecap="round" strokeWidth="10" />
    <Chair transform="translate(474 196)" />
    <Chair transform="translate(806 196) scale(-1 1)" />
  </svg>
)
