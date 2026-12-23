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
      {/* The outline of public/logo.svg, with the stem drawn on from 1090 to 2000 */}
      <path
        d="M795 1037A554.5 545 0 1 1 1109 545V2000H976V541A425 413.5 0 1 0 687.6 933.6ZM671.8 798.8A291 286.5 0 1 1 786 704.7L835.7 755V973ZM592.7 688.6A164.5 161 0 1 1 690.7 599.3L663 581 574.5 665Z"
        fillRule="evenodd"
      />
    </svg>
  </div>
)
