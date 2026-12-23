import React from 'react'

/** The clinic's slogan as an eye chart: out of focus on the wall, sharp through the lenses. */
const WORDS: [text: string, x: number, y: number, width: number][] = [
  ['CA SĂ', 476, 272, 420],
  ['VEZI', 1124, 272, 420],
  ['ȘI SĂ FII', 462, 470, 640],
  ['VĂZUT', 1138, 470, 560],
]
const Words = () => (
  <g className="glasses-words" textAnchor="middle">
    {WORDS.map(([text, x, y, width]) => (
      <text key={text} lengthAdjust="spacingAndGlyphs" textLength={width} x={x} y={y}>
        {text}
      </text>
    ))}
  </g>
)

const LEFT = 'M330 62H628Q742 62 736 182L726 330Q712 538 500 538H452Q246 538 226 330L216 182Q212 62 330 62Z'
const Lenses = () => (
  <>
    <path d={LEFT} />
    <path d={LEFT} transform="matrix(-1 0 0 1 1600 0)" />
  </>
)

export const Glasses: React.FC = () => (
  <div className="glasses">
    <svg aria-label="Vii la Ocularius, ca să vezi și să fii văzut!" role="img" viewBox="0 0 1600 600">
      <defs>
        <clipPath id="lenses">
          <Lenses />
        </clipPath>
        <filter height="130%" id="unfocused" width="110%" x="-5%" y="-15%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
      </defs>
      <g className="glasses-far" filter="url(#unfocused)">
        <Words />
      </g>
      <g clipPath="url(#lenses)">
        <rect fill="#fff" height="600" width="1600" />
        <g className="glasses-near">
          <Words />
        </g>
      </g>
      <g className="glasses-frame">
        <Lenses />
        <path d="M735 200Q800 150 865 200M216 170L-900 120M1384 170L2500 120" />
      </g>
    </svg>
  </div>
)
