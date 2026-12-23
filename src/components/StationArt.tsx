import React from 'react'
import type { Art } from '@/types'

/** Six flat drawings, one for each use of water treatment. All stand on the line y = 190, where the pipe runs.
 *  Colours come from CSS: a-w white, a-g pale grey, a-m mid blue, a-d dark blue. */
const windows = (x0: number, y0: number, cols: number, rows: number, dark: (i: number) => boolean) =>
  Array.from({ length: cols * rows }, (_, i) => (
    <rect className={dark(i) ? 'a-d' : 'a-m'} height="13" key={i} width="13" x={x0 + (i % cols) * 21} y={y0 + Math.floor(i / cols) * 24} />
  ))

const ART: Record<Art, React.ReactNode> = {
  // Boiler house: the round front of a fire-tube boiler, chimney, steam.
  steam: (
    <>
      <circle className="a-g" cx="166" cy="34" r="11" />
      <circle className="a-g" cx="184" cy="17" r="15" />
      <path className="a-g" d="M151 54h22v136h-22z" />
      <path className="a-d" d="M151 66h22v9h-22zM151 86h22v9h-22z" />
      <path className="a-w" d="M14 190V84l31 18V84l31 18V84l31 18V84l31 18v88z" />
      <path className="a-g" d="M104 140h47v12h-47z" />
      <circle className="a-d" cx="76" cy="150" r="31" />
      <circle className="a-m" cx="76" cy="150" r="24" />
      {[-12, 0, 12].map((y) => [-12, 0, 12].map((x) => <circle className="a-d" cx={76 + x} cy={148 + y} key={`${x}${y}`} r="3.5" />))}
      <path className="a-d" d="M66 180h20v10H66z" />
    </>
  ),
  // A boiler at rest: drum on two legs, gauge, valve wheel.
  boiler: (
    <>
      <path className="a-g" d="M44 146h14v44H44zM142 146h14v44h-14zM66 74h7v20h-7zM126 72h7v22h-7zM96 150h9v40h-9z" />
      <rect className="a-w" height="64" rx="28" width="172" x="14" y="90" />
      <path className="a-g" d="M52 90h6v64h-6zM142 90h6v64h-6z" />
      <circle className="a-d" cx="100" cy="122" r="18" />
      <circle className="a-m" cx="100" cy="122" r="12" />
      <circle className="a-w" cx="69" cy="58" r="20" />
      <circle className="a-d" cx="69" cy="58" r="14" />
      <path className="a-w" d="m67 60 9-11 2 2-8 12z" />
      <rect className="a-w" height="9" rx="4.5" width="44" x="108" y="64" />
    </>
  ),
  // District heating: blocks of flats.
  heating: (
    <>
      <path className="a-w" d="M22 48h84v142H22z" />
      <path className="a-g" d="M112 96h64v94h-64zM22 40h84v8H22zM112 88h64v8h-64z" />
      {windows(33, 60, 3, 4, (i) => i % 4 !== 1)}
      {windows(124, 108, 2, 2, (i) => i !== 1)}
      <path className="a-d" d="M54 160h20v30H54zM135 160h18v30h-18z" />
    </>
  ),
  // Cooling tower with its plume.
  cooling: (
    <>
      <g className="a-g">
        <circle cx="86" cy="42" r="15" />
        <circle cx="110" cy="33" r="20" />
        <circle cx="138" cy="19" r="13" />
      </g>
      <path className="a-w" d="M66 66h68c-3 46 6 78 20 100H46c14-22 23-54 20-100z" />
      <path className="a-g" d="M66 66h68l-.4 10H66.400z" />
      <path className="a-d" d="M46 166h108l8 24H38z" />
      <path className="a-m" d="m50 190 8-20 8 20zm23 0 8-20 8 20zm23 0 8-20 8 20zm23 0 8-20 8 20z" />
    </>
  ),
  // Water tower with a drop.
  drinking: (
    <>
      <path className="a-g" d="M88 116h24v74H88zM66 180h68v10H66zM58 104l8-4 20 80h-9zM142 104l-8-4-20 80h9z" />
      <path className="a-w" d="M44 60c30-30 82-30 112 0v22c0 24-18 38-40 38H84c-22 0-40-14-40-38z" />
      <path className="a-g" d="M95 24h10v18H95z" />
      <path className="a-d" d="M100 54c11 14 17 22 17 32a17 17 0 0 1-34 0c0-10 6-18 17-32z" />
      <path className="a-m" d="M91 86a9 9 0 0 0 9 9v5a14 14 0 0 1-14-14z" />
    </>
  ),
  // Waste water: a settling tank in section, with its scraper bridge.
  waste: (
    <>
      <path className="a-g" d="M18 128h10v62H18zM172 128h10v62h-10zM14 86h172v8H14zM22 94h7v16h-7zM171 94h7v16h-7z" />
      <path className="a-w" d="M12 108h176v34l-72 44H84l-72-44z" />
      <path className="a-m" d="M24 118h152v18l-64 39H88l-64-39z" />
      <path className="a-d" d="m57 156 31 19h24l31-19z" />
      <path className="a-w" d="M97 80h6v80h-6zM66 146h68v5H66z" />
      <rect className="a-w" height="26" rx="4" width="34" x="83" y="62" />
      <path className="a-g" d="M95 186h10v4H95z" />
    </>
  ),
}

export const StationArt: React.FC<{ art: Art }> = ({ art }) => (
  <svg aria-hidden="true" className="art" viewBox="0 0 200 190">
    {ART[art]}
  </svg>
)
