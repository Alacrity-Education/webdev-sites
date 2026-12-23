import React from 'react'

/** The clinic's slogan as an eye chart, read through a pair of glasses. Every letter stays inside a lens. */
const WORDS: [text: string, x: number, y: number, width: number, size: number][] = [
  ['CA SĂ', 479, 262, 405, 155],
  ['VEZI', 1121, 262, 400, 155],
  ['ȘI SĂ FII', 477, 428, 385, 104],
  ['VĂZUT', 1123, 428, 385, 120],
]
const Words = () => (
  <g className="glasses-words" textAnchor="middle">
    {WORDS.map(([text, x, y, width, size]) => (
      <text fontSize={size} key={text} lengthAdjust="spacingAndGlyphs" textLength={width} x={x} y={y}>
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
      </defs>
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
