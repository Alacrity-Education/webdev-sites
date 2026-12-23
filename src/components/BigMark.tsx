import React from 'react'

/** The sign with its globe, for the first screen. Its stem runs on to the lower edge of the screen. */
export const BigMark: React.FC = () => (
  <div aria-hidden="true" className="bigmark">
    <svg viewBox="0 0 1109 1090">
      <g className="globe" fill="none">
        <circle cx="539" cy="535" r="172" />
        <ellipse cx="539" cy="535" rx="78" ry="170" />
        <path d="M539 365v340M369 535h340M394 450h290M394 620h290" />
      </g>
      <use href="/logo.svg#semn" />
      <rect height="1200" width="133" x="976" y="800" />
    </svg>
  </div>
)
