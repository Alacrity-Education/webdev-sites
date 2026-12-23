import React from 'react'

const FINS = [0, 1, 2, 3, 4, 5, 6, 7]

/** The site's one picture: a wall-hung boiler, a washbasin and a radiator on the same pipes, which are
 *  the company's trades. Cold water comes in from the left edge of the screen, and the heating pipes go
 *  on past the right edge. Amber is warm water, blue is cold. */
export const HeatingDrawing: React.FC = () => (
  <svg aria-label="Desen: o centrală murală legată prin țevi de un lavoar și de un calorifer" className="drawing" role="img" viewBox="0 0 700 480">
    <g className="d-pipe d-cold">
      <path d="M-2400 440H84q14 0 14-14V280" />
      <path d="M98 366H352q14 0 14-14V262" />
      <path d="M198 280V426q0 14 14 14H2400" />
      <path d="M636 392V440" />
    </g>
    <g className="d-pipe d-warm">
      <path d="M131 280V330q0 12 12 12H322q14 0 14-14V262" />
      <path d="M165 280V404q0 12 12 12H2400" />
      <path d="M470 392V416" />
    </g>
    <path className="d-floor" d="M-2400 470H2400" />

    <path className="d-line" d="M130 -900V40M166 -900V40" />
    <path className="d-line d-cap" d="M120 2H176" />
    <rect className="d-body" height="252" rx="16" width="172" x="62" y="28" />
    <path className="d-line" d="M62 214H234" />
    <circle className="d-line" cx="96" cy="247" r="13" />
    <path className="d-line" d="M96 247l6-8" />
    <rect className="d-screen" height="26" rx="5" width="54" x="121" y="234" />
    <circle className="d-knob" cx="204" cy="247" r="10" />
    <path className="d-flame" d="M148 84c5 20 27 30 27 55a27 27 0 0 1-54 0c0-13 7-19 11-28 4 5 6 8 7 13 7-11 11-24 9-40z" />

    <path className="d-tap" d="M351 196V168q0-16 16-16h8q14 0 14 14v6" />
    <path className="d-body" d="M286 196H416a8 8 0 0 1 8 8c0 34-22 58-56 58H334c-34 0-56-24-56-58a8 8 0 0 1 8-8z" />
    <rect className="d-body" height="112" rx="10" width="96" x="303" y="20" />
    <path className="d-line d-shine" d="M322 66l24-24M322 90l42-42" />

    {FINS.map((i) => (
      <rect className="d-body" height="176" key={i} rx="12" width="24" x={458 + i * 24} y="216" />
    ))}
    <path className="d-line" d="M458 244H650M458 364H650" />
    <circle className="d-knob" cx="470" cy="398" r="8" />
  </svg>
)
