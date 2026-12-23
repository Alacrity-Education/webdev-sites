import React from 'react'

/** The company's mark, redrawn from its logo: house, fir and mountains held by a leaf. Colours come from the CSS. */
export const Mark: React.FC = () => (
  <svg aria-hidden="true" className="mark" height="830" viewBox="38 36 1266 846" width="1266">
    <g className="mark-ink">
      <path d="M252 652 524 342V241h40v50l79-81v273C480 512 352 578 252 652Z" />
      <path d="M536 104l-6 30 19 42-9 37" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="13" />
      <path d="M410 668l82-113 71 66 52-47 58 41 113-108 102 74 26-41 53 73c-62 38-122 62-187 63-124-14-248-29-370-8Z" />
    </g>
    <g className="mark-green">
      <path d="M667 478V44l101 143-36-9c-13-3-13 14-1 17l55 17c14 11 25 28 32 47l-46-12c-14-3-16 13-3 18l62 21c15 11 26 28 34 42l-60-14c-14-3-17 13-3 18l70 24c17 12 29 27 38 41l-55-15c-14-3-18 13-4 18l72 27c10 4 16 9 17 13-92 12-182 24-274 38Z" />
      <path
        d="M52 866C240 600 600 432 1290 482 1080 540 930 690 776 684 520 640 330 660 52 866Z"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="18"
      />
    </g>
  </svg>
)

export const Logo: React.FC = () => (
  <span className="logo">
    <Mark />
    <span className="wordmark">
      Colcear <b>Servcom</b>
    </span>
  </span>
)
