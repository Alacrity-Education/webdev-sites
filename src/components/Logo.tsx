import React from 'react'

/** The company's wordmark, redrawn as shapes from the picture on its site. Takes the colour of the text. */
export const Logo: React.FC = () => (
  <svg aria-hidden="true" className="logo" viewBox="36 28 1222 326">
    <path d="M648 30 669 72 648 114 627 72Z" fill="currentColor" />
    <path
      d="M566 350 648 168 731 350H705L648 219 592 350ZM1087 350 1169 168 1252 350H1226L1169 219 1113 350Z"
      fill="currentColor"
    />
    <path
      d="M121 187C104 175 53 170 53 213 53 262 134 238 134 297 134 350 82 352 60 329M421 191A81 81 0 1 0 421 331M880 173V339H949"
      fill="none"
      stroke="currentColor"
      strokeWidth="23"
    />
  </svg>
)
