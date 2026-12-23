import React from 'react'

/**
 * The site's drawing: one guarded site seen from the side, in six cells of 200 x 260.
 * The orange line underground joins every device. On the front page the cells stand side by side
 * and read as one picture; the products page uses each cell alone.
 */
const GROUND = 206
const LINE = 234

/** From the line up to the device at (x, y). */
const Tap: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <>
    <path className="s-line" d={`M${x} ${LINE}V${y}`} />
    <circle className="s-node" cx={x} cy={LINE} r="5" />
  </>
)

const Mesh: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const d: string[] = []
  for (let x = from; x <= to; x += 10) d.push(`M${x} 118V${GROUND}`)
  for (let y = 124; y < GROUND; y += 16) d.push(`M${from} ${y}H${to}`)
  return <path className="s-thin" d={d.join('')} />
}

const ART: Record<string, React.ReactNode> = {
  // A welded fence with outward arms and a pair of detection beams in front of it
  perimeter: (
    <>
      <Mesh from={0} to={200} />
      <path className="s-post" d="M20 206V112l-12-16M100 206V112l-12-16M180 206V112l-12-16" />
      <path className="s-thin" d="M-2 98H170M-2 104H176" />
      <path className="s-beam" d="M52 146H148M52 164H148M52 182H148" />
      <path className="s-body" d="M40 132h12v74H40zM148 132h12v74h-12z" />
      <Tap x={46} y={206} />
      <Tap x={154} y={206} />
    </>
  ),
  // A camera on a mast sees a person in the dark
  night: (
    <>
      <path className="s-cone" d="M62 62L190 104Q202 156 184 206H104Z" />
      <circle className="s-pale" cx="156" cy="34" r="13" />
      <circle className="s-sky" cx="162" cy="30" r="12" />
      <path className="s-post" d="M36 206V66" />
      <path className="s-body" d="M30 48h34l8 6v14l-8 6H30z" />
      <circle className="s-sky" cx="63" cy="61" r="6.5" />
      <path className="s-pale" d="M151 140a8.5 8.5 0 1 0 0-.1zM148 154h23l6 27-6 2-4-14-1 37h-6l-1-20-2 20h-6l1-37-6 14-6-2z" />
      <Tap x={36} y={206} />
    </>
  ),
  // A door with its reader
  access: (
    <>
      <path className="s-wall" d="M30 70H202V206H30z" />
      <path className="s-roof" d="M22 60H202V70H22z" />
      <path className="s-sky" d="M60 96h62v110H60z" />
      <path className="s-door" d="M66 102h50v104H66z" />
      <path className="s-glass" d="M74 112h34v38H74z" />
      <path className="s-post s-fine" d="M106 162v14" />
      <path className="s-body" d="M138 134h22v36h-22z" />
      <path className="s-sky" d="M143 139h12v9h-12z" />
      <circle className="s-node" cx="149" cy="159" r="4" />
      <Tap x={149} y={170} />
    </>
  ),
  // The camera on the corner of the building
  cctv: (
    <>
      <path className="s-wall" d="M-5 70H124V206H-5z" />
      <path className="s-roof" d="M-5 60H132V70H-5z" />
      <path className="s-sky" d="M14 104h82v52H14z" />
      <path className="s-glass" d="M20 110h33v18H20zM57 110h33v18H57zM20 132h33v18H20zM57 132h33v18H57z" />
      <path className="s-cone" d="M181 102L198 206H146Z" />
      <path className="s-post" d="M124 92h20" />
      <path className="s-body" d="M142 78l40 12-5 18-40-12z" />
      <path className="s-pale" d="M182 90l7 2-5 18-7-2z" />
      <Tap x={134} y={92} />
    </>
  ),
  // A lattice mast with an antenna
  signal: (
    <>
      <path className="s-post s-fine" d="M76 206L94 62M124 206L106 62M91 86h18M88 110h24M85 134h30M82 158h36M79 182h42" />
      <path className="s-thin s-strong" d="M91 86l21 24-27 24 33 24-39 24M109 86l-21 24 27 24-33 24 39 24" />
      <path className="s-post" d="M100 62V34" />
      <path className="s-body" d="M112 74a21 21 0 0 1 0 40z" />
      <circle className="s-node" cx="100" cy="32" r="5" />
      <path className="s-wave" d="M114 20a18 18 0 0 1 0 24M124 10a32 32 0 0 1 0 44M86 20a18 18 0 0 0 0 24M76 10a32 32 0 0 0 0 44" />
      <Tap x={100} y={182} />
    </>
  ),
  // A power cabinet and its batteries
  power: (
    <>
      <path className="s-body" d="M34 92h66v114H34z" />
      <path className="s-roof" d="M28 84h78v9H28z" />
      <path className="s-sky" d="M71 110l-21 34h15l-5 28 23-37H67z" />
      <path className="s-vent" d="M46 184h42M46 192h42" />
      <path className="s-wall s-edge" d="M122 160h50v46h-50zM122 112h50v46h-50z" />
      <path className="s-pale" d="M130 154h10v6h-10zM154 154h10v6h-10zM130 106h10v6h-10zM154 106h10v6h-10z" />
      <path className="s-mark" d="M130 134h10M135 129v10M154 134h10M130 182h10M135 177v10M154 182h10" />
      <Tap x={67} y={206} />
    </>
  ),
}

/** `edge` lets the ground and the line run on to that side of the screen. */
export const Cell: React.FC<{ art: string; edge?: 'left' | 'right' }> = ({ art, edge }) => {
  const from = edge === 'left' ? -2000 : -5
  const to = edge === 'right' ? 2200 : 205
  return (
    <svg aria-hidden="true" className="cell" preserveAspectRatio="xMidYMax meet" viewBox="0 0 200 260">
      <path className="s-ground" d={`M${from} ${GROUND}H${to}V261H${from}z`} />
      <path className="s-line" d={`M${from} ${LINE}H${to}`} />
      {ART[art]}
    </svg>
  )
}
