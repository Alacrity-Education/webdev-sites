import React from 'react'

/** One wire: where the left beads end, where the right beads start, and the colour of each bead from the gap outwards. */
const WIRES = [
  { left: 850, right: 1090, l: 'wllllll', r: 'llllllll' },
  { left: 1010, right: 1200, l: 'lllllllll', r: 'dddddd' },
  { left: 790, right: 960, l: 'dddddd', r: 'wwlllllll' },
  { left: 930, right: 1170, l: 'llllllll', r: 'wllllll' },
]
const NAMES: Record<string, string> = { l: 'bead', w: 'bead white', d: 'bead dark' }
const PITCH = 54

/** The drawing on the front page. Its middle third is what a phone shows. */
export const Abacus: React.FC = () => (
  <div aria-hidden="true" className="abacus">
    <svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 1920 360">
      {WIRES.map(({ left, right, l, r }, i) => {
        const y = 48 + i * 88
        const beads = (row: string, x: number, step: number) =>
          [...row].map((c, n) => <rect className={NAMES[c]} height="76" key={n} rx="24" width="48" x={x + n * step} y={y - 38} />)
        return (
          <React.Fragment key={y}>
            <line x2="1920" y1={y} y2={y} />
            <g className="beads" style={{ '--from': '-60px' } as React.CSSProperties}>
              {beads(l, left - PITCH, -PITCH)}
            </g>
            <g className="beads" style={{ '--from': '60px' } as React.CSSProperties}>
              {beads(r, right, PITCH)}
            </g>
          </React.Fragment>
        )
      })}
    </svg>
  </div>
)
