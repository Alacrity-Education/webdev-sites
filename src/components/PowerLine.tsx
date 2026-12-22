import React from 'react'

const GROUND = 560

/** A concrete pole, slightly tapered. */
const Pole: React.FC<{ x: number; top: number; w?: number }> = ({ x, top, w = 13 }) => (
  <path d={`M${x - w / 2} ${top}h${w}l5 ${GROUND - top}h${-w - 10}z`} />
)

/** Crossarm with three pin insulators; the conductors rest on them. */
const Crossarm: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <>
    <path d={`M${x - 74} ${y}h148v9H${x - 74}z`} />
    <path d={`M${x - 52} ${y + 9}h11L${x - 4} ${y + 46}v-13zM${x + 52} ${y + 9}h-11L${x + 4} ${y + 46}v-13z`} />
    {[-64, 0, 64].map((d) => (
      <path d={`M${x + d - 4} ${y - 18}h8v4h4v5h-3v3h4v6h-18v-6h4v-3h-3v-5h4z`} key={d} />
    ))}
  </>
)

const Label: React.FC<{ x: number; lines: [string, string?] }> = ({ x, lines }) => (
  <text textAnchor="middle" x={x} y={GROUND + 58}>
    {lines.map((l, i) => (
      <tspan dy={i ? '1.2em' : 0} key={l} x={x}>
        {l}
      </tspan>
    ))}
  </text>
)

/** The work the company lists, in one line: 20 kV line, transformer station, 0,4 kV line, connection,
 *  underground cable. Lines and ground run past the drawing to the edges of the screen. */
export const PowerLine: React.FC = () => (
  <svg
    aria-label="Desen: o linie electrică aeriană de 20 kV ajunge la un post de transformare, de unde pleacă o linie de 0,4 kV spre o casă și un cablu subteran spre o hală."
    className="power-line"
    role="img"
    viewBox="0 0 1440 660"
  >
    <path className="pl-ground" d={`M-1400 ${GROUND}h4200v200h-4200z`} />

    {/* 20 kV conductors, from the right edge to the transformer station */}
    <g className="pl-wire">
      {[-64, 0, 64].map((d) => (
        <path d={`M${1010 + d} 172Q${1175 + d} 218 ${1340 + d} 142Q${1720 + d} 200 ${2100 + d} 120`} key={d} />
      ))}
      <path d="M946 190Q940 250 984 338M1010 190Q1022 262 1010 338M1074 190Q1080 250 1036 338" />
    </g>
    {/* 0,4 kV line and the connection to the house */}
    <g className="pl-cable">
      <path d="M1000 458C975 470 985 330 1003 322Q850 398 720 352Q590 440 489 470" />
    </g>
    {/* underground cable */}
    <path className="pl-under" d={`M1010 ${GROUND}v24H262v-24`} />

    <g className="pl-ink">
      <Pole top={132} x={1340} />
      <Crossarm x={1340} y={160} />
      <Pole top={162} w={15} x={1010} />
      <Crossarm x={1010} y={190} />
      <Pole top={330} w={11} x={720} />
      <path d="M706 346h28v8h-28z" />
      {/* platform */}
      <path d="M948 432h124v9H948zM960 441h10l32 32v12zM1060 441h-10l-32 32v12z" />
    </g>

    {/* transformer */}
    <g>
      <path className="pl-ink" d="M980 338h8v16h-8zM1006 338h8v16h-8zM1032 338h8v16h-8z" />
      <path className="pl-white" d="M962 354h96v78h-96z" />
      <path className="pl-ink" d="M970 368h5v52h-5zM983 368h5v52h-5zM996 368h5v52h-5zM1019 368h5v52h-5zM1032 368h5v52h-5zM1045 368h5v52h-5z" />
    </g>
    {/* distribution panel on the pole */}
    <path className="pl-white" d="M992 452h36v52h-36z" />
    <path className="pl-accent" d="m1013 462-10 17h7l-3 14 11-18h-7z" />

    {/* house */}
    <path className="pl-ink" d="m372 480 66-46 66 46v8H372z" />
    <path className="pl-white" d="M384 488h108v72H384z" />
    <path className="pl-accent" d="M398 504h22v22h-22z" />
    <path className="pl-ink" d="M446 510h22v50h-22zM484 474h12v16h-12z" />

    {/* workshop, left out on phones */}
    <g className="pl-far">
      <path className="pl-ink" d="M170 484v-30l46 30v-30l46 30v-30l46 30v-30l46 30v8H170z" />
      <path className="pl-white" d="M176 492h172v68H176z" />
      <path className="pl-accent" d="M190 506h30v16h-30zM230 506h30v16h-30z" />
      <path className="pl-ink" d="M290 512h40v48h-40z" />
      <Label lines={['Cablu', 'subteran']} x={262} />
    </g>

    <Label lines={['Branșament']} x={438} />
    <Label lines={['Linie', '0,4 kV']} x={720} />
    <Label lines={['Post de', 'transformare']} x={1010} />
    <Label lines={['Linie', '20 kV']} x={1290} />
  </svg>
)
