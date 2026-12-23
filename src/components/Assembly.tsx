import React from 'react'
import { bolt } from './bolt'

const Y = 180
const D = 80 // an M16 bolt at five units per millimetre
const L = 450
const b = bolt(D, L, 220, 10)

/** Two flutes of a masonry drill, drawn as bands that turn around the axis. */
const flutes = Array.from({ length: 9 }, (_, i) => {
  const x = -40 + i * 46
  return `M${x} 38C${x + 14} 14 ${x + 26} -14 ${x + 40} -38H${x + 58}C${x + 44} -14 ${x + 32} 14 ${x + 18} 38Z`
}).join('')

/** The first screen's drawing: drill, wall, bolt, washer and nut, apart along one axis as in an assembly drawing. */
export const Assembly: React.FC = () => (
  <svg aria-hidden="true" className="assembly" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1600 360">
    <defs>
      <clipPath id="bit">
        <path d="M-20 -38H378L418 0L378 38H-20Z" />
      </clipPath>
    </defs>
    <g className="as-all">
    <path className="axis" d={`M0 ${Y}H1600`} />
    <g transform={`translate(0 ${Y})`}>
      <g className="as-bit">
        <path className="steel-dark" d="M-20 -38H378L418 0L378 38H-20Z" />
        <path className="steel-mid" clipPath="url(#bit)" d={flutes} />
        <path className="steel-tip" d="M372 -46H386L426 0L386 46H372L392 0Z" />
      </g>
      <g className="wall">
        <path d="M470 -180H610V-46H470Z" />
        <path d="M470 46H610V180H470Z" />
        <path className="stones" d="M496 -150l22 -8 12 16 -16 14 -20 -6zM560 -128l26 6 2 20 -22 6 -14 -16zM500 -92l18 -4 8 14 -14 10 -14 -6zM566 -78l16 -4 6 12 -12 8zM490 82l26 -6 10 18 -18 14 -20 -8zM556 70l20 4 4 16 -18 6 -10 -12zM540 126l24 -8 14 16 -14 16 -24 -6zM494 140l14 -4 8 12 -12 8z" />
      </g>
      <g className="as-bolt">
        <g transform="translate(732 0)">
          <path className="red" d={b.shank} />
          <path className="red-line" d={b.lines} />
          <path className="red" d={b.head} />
          <path className="red-line" d={b.faces} />
        </g>
        <g className="dim">
          <path d="M732 82V136M1182 50V136M732 124H1182" />
          <path className="arrow" d="M732 124l16 -5v10zM1182 124l-16 -5v10z" />
          <text x="957" y="114">
            90
          </text>
          <text x="850" y="-60">
            M16
          </text>
        </g>
      </g>
      <g className="as-nut">
        <rect className="steel-mid" height="150" rx="2" width="15" x="1232" y="-75" />
        <path className="nut steel-dark" d="M1304 -72H1356Q1366 -54 1360 -36Q1370 0 1360 36Q1366 54 1356 72H1304Q1294 54 1300 36Q1290 0 1300 -36Q1294 -54 1304 -72Z" />
        <path className="nut steel-line" d="M1300 -36H1360M1300 36H1360" />
      </g>
    </g>
    </g>
  </svg>
)
