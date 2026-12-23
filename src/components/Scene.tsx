import React from 'react'

/** The way of the current through the works the company names: substation, overhead line, pole-mounted
 *  transformer, underground cable, transformer cabin, buildings. Narrow screens show the middle part. */
const GROUND = 236

const Insulators: React.FC<{ at: number[]; y: number }> = ({ at, y }) => (
  <>
    {at.map((x) => (
      <path className="sc-navy" d={`M${x - 4} ${y}h8v-5h-2v-3h2v-5h-8v5h2v3h-2z`} key={x} />
    ))}
  </>
)

/** A sagging wire from one point to another. */
const wire = (x1: number, y1: number, x2: number, y2: number, sag = 22) =>
  `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}`

const Windows: React.FC<{ x: number; y: number; cols: number; rows: number; dx: number; dy: number; lit: number[] }> = ({ x, y, cols, rows, dx, dy, lit }) => (
  <>
    {Array.from({ length: cols * rows }, (_, i) => (
      <rect className={lit.includes(i) ? 'sc-lit' : 'sc-blue'} height="15" key={i} width="12" x={x + (i % cols) * dx} y={y + Math.floor(i / cols) * dy} />
    ))}
  </>
)

export const Scene: React.FC = () => (
  <svg
    aria-label="Desen: o stație electrică, o linie aeriană, un post de transformare pe stâlp, o linie subterană, un post de transformare în cabină și clădiri."
    className="scene"
    preserveAspectRatio="xMidYMax slice"
    role="img"
    viewBox="0 0 1440 320"
  >
    {/* Wires */}
    <g className="sc-wire">
      <path d={`${wire(-160, 40, 74, 40)}${wire(-160, 64, 62, 64)}${wire(-160, 64, 126, 64)}`} />
      <path d={`${wire(114, 40, 222, 76)}${wire(136, 64, 222, 76, 12)}`} />
      <path d={`${wire(342, 76, 456, 57, 14)}${wire(342, 76, 480, 57, 14)}${wire(342, 76, 504, 57, 14)}`} />
      <path d={`${wire(456, 57, 616, 57)}${wire(480, 57, 640, 57)}${wire(504, 57, 664, 57)}`} />
      <path d="M616 70L626 118M640 70V118M664 70L654 118" />
      <path d="M240 76V151M282 76V151M324 76V151" />
    </g>
    {/* Tower */}
    <g className="sc-line">
      <path d={`M64 ${GROUND}L88 24L100 24L124 ${GROUND}M74 40H114M52 64H136M70 184L116 160M118 184L72 160M76 130L110 108M112 130L78 108`} />
    </g>
    {/* Substation */}
    <g className="sc-line">
      <path d={`M222 ${GROUND}V76M342 ${GROUND}V76M212 76H352M222 100L234 76M342 100L330 76`} />
    </g>
    <path className="sc-navy" d={`M234 172h96v64h-96z`} />
    <path className="sc-blue" d="M244 182h6v44h-6zM256 182h6v44h-6zM268 182h6v44h-6zM290 182h6v44h-6zM302 182h6v44h-6zM314 182h6v44h-6z" />
    <Insulators at={[240, 282, 324]} y={172} />
    <Insulators at={[240, 282, 324]} y={159} />
    {/* Line pole */}
    <path className="sc-navy" d={`M475 58h10l3 178h-16zM446 70h68v8h-68z`} />
    <Insulators at={[456, 480, 504]} y={70} />
    {/* Pole with transformer */}
    <path className="sc-navy" d={`M635 58h10l4 178h-18zM606 70h68v8h-68zM596 174h88v7h-88zM600 181l32 30v-9l-24 -21zM680 181l-32 30v-9l24 -21z`} />
    <Insulators at={[616, 640, 664]} y={70} />
    <rect className="sc-white sc-edge" height="42" width="64" x="608" y="132" />
    <path className="sc-navy" d="M618 140h4v26h-4zM628 140h4v26h-4zM638 140h4v26h-4zM648 140h4v26h-4zM658 140h4v26h-4z" />
    <Insulators at={[626, 640, 654]} y={132} />
    {/* Buildings and the cabin */}
    <path className="sc-white" d={`M790 ${GROUND}V126h108v110z`} />
    <path className="sc-navy" d={`M784 118h120v8H784zM834 ${GROUND}v-26h20v26z`} />
    <Windows cols={4} dx={24} dy={28} lit={[1, 6]} rows={2} x={802} y={140} />
    <path className="sc-white" d={`M1004 ${GROUND}v-62h84v62z`} />
    <path className="sc-navy" d={`M996 166h100v8h-100zM1016 ${GROUND}v-44h24v44zM1052 192h26v4h-26zM1052 200h26v4h-26zM1052 208h26v4h-26z`} />
    <path className="sc-white" d={`M1142 ${GROUND}V74h84v162z`} />
    <path className="sc-navy" d={`M1136 66h96v8h-96zM1174 ${GROUND}v-26h20v26z`} />
    <Windows cols={3} dx={24} dy={28} lit={[2, 4, 9]} rows={4} x={1154} y={88} />
    <path className="sc-white" d={`M1290 ${GROUND}V150h160v86z`} />
    <path className="sc-navy" d="M1284 142h176v8h-176z" />
    <Windows cols={6} dx={25} dy={30} lit={[0, 8]} rows={2} x={1304} y={164} />
    {/* Ground, and the cable in it */}
    <path className="sc-navy" d={`M-400 ${GROUND}h2240v90H-400z`} />
    <path className="sc-cable" d={`M640 ${GROUND}v14q0 8 8 8H1364q8 0 8 -8v-14M844 258v-22M1028 258v-22M1184 258v-22`} />
    <g className="sc-label">
      <text x="282" y="294">Stație electrică</text>
      <text x="480" y="294">Linie aeriană</text>
      <text x="640" y="294">Post de transformare</text>
      <text x="844" y="294">Linie subterană</text>
      <text x="1046" y="294">Post în cabină</text>
      <text x="1184" y="294">Clădiri</text>
    </g>
  </svg>
)
