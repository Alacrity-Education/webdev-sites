import React from 'react'

/** A fuel hose that sweeps over the page like the arc of the logo and ends in a nozzle.
 *  Its line continues to the left of the picture, so it always reaches the edge of the screen.
 *  `short`: the hose comes from above, for places where the long one would cross a title. */
export const Hose: React.FC<{ short?: boolean }> = ({ short }) => (
  <svg aria-hidden="true" className="hose" viewBox="0 0 1800 600">
    <path d={`${short ? 'M1590,-700C1600,-300 1735,60 1735,320' : 'M-1500,860C-1000,500 -460,260 -20,150C420,40 860,22 1190,48C1500,74 1735,150 1735,320'}C1735,420 1650,462 1530,426`} fill="none" stroke="var(--orange)" strokeWidth="42" />
    <g transform="translate(1160 262) rotate(20)">
      <path d="M20,46H-60Q-118,46 -140,96L-172,172" fill="none" stroke="#8d8580" strokeWidth="30" />
      <path d="M150,78Q150,150 214,150H318Q352,150 352,104V60" fill="none" stroke="var(--ink)" strokeWidth="18" />
      <path d="M214,72Q206,112 236,132" fill="none" stroke="var(--orange)" strokeLinecap="round" strokeWidth="16" />
      <path d="M20,0H170Q196,0 216,8L398,26Q420,28 420,50V62Q420,84 398,84H40Q8,84 8,56V14Q8,0 20,0Z" fill="var(--ink)" />
      <rect fill="var(--orange)" height="72" rx="6" width="34" x="-14" y="10" />
      <rect fill="#fff" height="34" rx="6" width="96" x="52" y="24" />
    </g>
    <path d="M944,452C966,488 978,506 978,526A34,34 0 0 1 910,526C910,506 922,488 944,452Z" fill="var(--orange)" />
  </svg>
)
