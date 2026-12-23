import React from 'react'

const COLS = 12
const ROWS = 5

/** The 2015 job: 60 photovoltaic panels, 5 rows of 12, on a metal frame over a flat roof. */
export const Solar: React.FC = () => (
  <svg
    aria-label="Desen: 60 de panouri fotovoltaice pe o structură metalică, pe un acoperiș plat."
    className="solar"
    role="img"
    viewBox="0 0 640 330"
  >
    <path className="so-frame" d="M104 232v30M212 232v30M320 232v30M428 232v30M536 232v30" />
    {Array.from({ length: ROWS * COLS }, (_, i) => {
      const [r, c] = [Math.floor(i / COLS), i % COLS]
      // Narrower towards the back: x runs from the middle, scaled by the row.
      const w = (y: number) => 19 + y * 2.7
      const [t, b] = [w(r + 0.08), w(r + 0.92)]
      const [yt, yb] = [36 + r * 40, 36 + r * 40 + 36]
      const x = (k: number, s: number) => (320 + (c - COLS / 2 + k) * s * 1.42).toFixed(1)
      return <path className="so-panel" d={`M${x(0.06, t)} ${yt}L${x(0.94, t)} ${yt}L${x(0.94, b)} ${yb}L${x(0.06, b)} ${yb}z`} key={i} />
    })}
    <path className="so-roof" d="M0 262h640v14H0z" />
    <path className="so-wall" d="M20 276h600v54H20z" />
  </svg>
)
