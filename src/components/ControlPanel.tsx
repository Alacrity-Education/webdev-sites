import React from 'react'

/** One feeder: name plate, ammeter, signal lamp, switch. `at` is where the needle stops, in degrees (0–90). */
const FEEDERS = [
  { name: '110 kV', at: 62 },
  { name: '20 kV', at: 48 },
  { name: '0,4 kV', at: 71 },
]

/** The pivot sits in the lower right corner of the dial, as on real square panel ammeters. */
const PIVOT = 150
const RADIUS = 112
const point = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return `${(PIVOT - r * Math.cos(a)).toFixed(1)} ${(PIVOT - r * Math.sin(a)).toFixed(1)}`
}

const Ammeter: React.FC<{ at: number }> = ({ at }) => (
  <>
    <rect className="cp-black" height="176" rx="7" width="176" />
    <rect className="cp-white" height="154" rx="3" width="154" x="11" y="11" />
    <path className="cp-scale" d={`M${point(0, RADIUS)}A${RADIUS} ${RADIUS} 0 0 1 ${point(90, RADIUS)}`} />
    {Array.from({ length: 11 }, (_, i) => (
      <path className={i % 5 ? 'cp-tick' : 'cp-tick cp-tick-5'} d={`M${point(i * 9, RADIUS)}L${point(i * 9, i % 5 ? RADIUS + 9 : RADIUS + 15)}`} key={i} />
    ))}
    <text className="cp-unit" x="28" y="54">
      A
    </text>
    <g className="cp-needle" style={{ '--at': `${at}deg` } as React.CSSProperties}>
      <path d={`M${PIVOT - RADIUS - 5} ${PIVOT}L${PIVOT} ${PIVOT - 3.5}v7z`} />
    </g>
    <path className="cp-black" d="M168 104v64h-64v-3a61 61 0 0 1 61-61z" />
  </>
)

/** The door of a control panel with an ammeter for each voltage the company works at. */
export const ControlPanel: React.FC = () => (
  <div className="control-panel">
    <svg
      aria-label="Desen: ușa unui tablou de comandă cu trei ampermetre, etichetate 110 kV, 20 kV și 0,4 kV."
      preserveAspectRatio="xMidYMin slice"
      role="img"
      viewBox="0 0 640 470"
    >
      {FEEDERS.map((f, i) => (
        <g key={f.name} transform={`translate(${16 + i * 216} 0)`}>
          <rect className="cp-black" height="46" rx="3" width="176" />
          <text className="cp-name" textAnchor="middle" x="88" y="33">
            {f.name}
          </text>
          <g transform="translate(0 66)">
            <Ammeter at={f.at} />
          </g>
          <g className="cp-low">
            <circle className="cp-black" cx="88" cy="292" r="21" />
            <circle className="cp-lamp" cx="88" cy="292" r="14" />
            <circle className="cp-black" cx="88" cy="396" r="52" />
            <path className="cp-handle" d="M78 354h20v84H78z" transform="rotate(45 88 396)" />
          </g>
        </g>
      ))}
    </svg>
  </div>
)
