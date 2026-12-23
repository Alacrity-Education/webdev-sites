import React from 'react'

/**
 * What stands in the semi-anechoic chamber: the appliance under test on its turntable, the receiving
 * antenna on its mast, and the 3 m between them. The hero around it is the room: absorbing tiles on the
 * ceiling and the walls, none on the floor (see .hero in globals.css). The picture stands on the floor.
 */
const ELEMENTS = [
  [470, 26],
  [496, 34],
  [524, 43],
  [554, 53],
  [586, 64],
  [620, 76],
]

export const Chamber: React.FC = () => (
  <svg aria-hidden="true" className="chamber" viewBox="8 14 660 426">
    {/* field between the two */}
    <g className="c-wave">
      <path d="M300 129a106 106 0 0 1 0 100" />
      <path d="M340 112a142 142 0 0 1 0 134" />
      <path d="M380 95a178 178 0 0 1 0 168" />
    </g>

    {/* appliance: a front-loading washing machine */}
    <rect className="c-deep" height="14" rx="3" width="248" x="16" y="426" />
    <rect className="c-ink" height="12" width="180" x="50" y="414" />
    <rect className="c-white" height="230" rx="10" width="190" x="45" y="184" />
    <path className="c-hair" d="M45 236h190" />
    <rect className="c-grey" height="20" rx="4" width="58" x="60" y="200" />
    <circle className="c-ink" cx="164" cy="210" r="11" />
    <circle className="c-red" cx="196" cy="210" r="5" />
    <circle className="c-red" cx="214" cy="210" r="5" />
    <circle className="c-grey" cx="140" cy="322" r="66" />
    <circle className="c-ink" cx="140" cy="322" r="49" />
    <path className="c-shine" d="M107 312a35 35 0 0 1 22-24" />

    {/* log-periodic antenna on its mast */}
    <path className="c-mast" d="M596 179v235M596 372l-52 54M596 372l52 54" />
    <path className="c-boom" d="M452 172h192M452 186h192" />
    {ELEMENTS.map(([x, l]) => (
      <path className="c-rod" d={`M${x} ${179 - l!}v${l! * 2}`} key={x} />
    ))}

    {/* measuring distance */}
    <g className="c-dim">
      <path d="M140 170V60M452 158V60M140 74h312" />
      <path d="M154 66l-14 8 14 8M438 66l14 8-14 8" />
    </g>
    <text className="c-text" textAnchor="middle" x="296" y="54">
      3 m
    </text>
  </svg>
)
