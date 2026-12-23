import React from 'react'

const BAY = 100
/** Paint of the cars in each row, left to right; '' is a free place. */
const ROWS = [
  ['#fff', '#a9b4ff', '#fff', '', '#d9e0ff', '#fff', '#a9b4ff', '#fff'],
  ['#d9e0ff', '#fff', '', '#fff', '#a9b4ff', '#fff', '#f26a00', '#fff'],
  ['#fff', '#fff', '#a9b4ff', '#d9e0ff', '#fff', '', '#fff', '#a9b4ff'],
]
const TOPS = [-60, 250, 440]

/** A car seen from above, nose up, 60 by 130, drawn around its centre. */
const Car: React.FC<{ x: number; y: number; paint: string; turn?: number }> = ({ x, y, paint, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d="M-36-22h72v8h-72z" fill={paint} />
    <rect fill={paint} height="130" rx="15" width="60" x="-30" y="-65" />
    <path d="M-24-28q24-12 48 0l-5 20h-38zM-20 38h40l4 14q-24 7-48 0z" fill="#000071" />
    <path d="M-26-20l5 16v36l-5 14zM26-20l-5 16v36l5 14z" fill="#000071" />
  </g>
)

/** The market seen from above. The white lines of the places repeat the upright bars of the logo. */
export const Parking: React.FC = () => (
  <svg aria-hidden="true" className="parking" preserveAspectRatio="xMinYMid slice" viewBox="0 0 800 600">
    {TOPS.map((top, r) => (
      <g key={top}>
        {ROWS[r]!.map((paint, i) => (
          <React.Fragment key={i}>
            <path d={`M${i * BAY + 3} ${top}v170`} stroke="#fff" strokeWidth="6" />
            {paint && <Car paint={paint} turn={(i + r) % 3 ? 0 : 180} x={i * BAY + 53} y={top + 85} />}
          </React.Fragment>
        ))}
      </g>
    ))}
    <Car paint="#fff" turn={90} x={250} y={180} />
  </svg>
)
