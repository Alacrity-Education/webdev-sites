import React from 'react'

const range = (from: number, to: number, step: number) => Array.from({ length: Math.ceil((to - from) / step) }, (_, i) => from + i * step)

/** One bay of crane lattice: a zigzag between two parallel lines. */
const zigzag = (from: number, to: number, step: number, a: number, b: number, vertical?: boolean) =>
  range(from, to + 1, step)
    .map((p, i) => (vertical ? `${i % 2 ? b : a} ${p}` : `${p} ${i % 2 ? b : a}`))
    .join(' ')

const ROOF = 440
const EAVES = 500
const GROUND = 680
/** Where the wall and the roof are finished; beyond them only the frame stands. */
const WALL_END = 840
const ROOF_END = 760
const FRAMES = range(800, 1161, 90)

/** Front page drawing: a hall being clad with wall and roof panels, seen from its long side. It stands on the green band below. */
export const Scene: React.FC = () => (
  <svg aria-hidden="true" className="scene" preserveAspectRatio="xMaxYMax slice" viewBox="0 0 1440 680">
    {/* Frame */}
    <g fill="none" stroke="var(--navy)" strokeWidth="6">
      <path d={FRAMES.map((x) => `M${x} ${GROUND}V${ROOF}`).join('')} />
      <path d={`M${ROOF_END} ${ROOF + 3}H1163M${ROOF_END} ${EAVES}H1163`} />
      <path d={`M${ROOF_END} 470H1160M${WALL_END} 560H1160M${WALL_END} 620H1160M1070 ${GROUND}L1160 ${EAVES}M1070 ${EAVES}L1160 ${GROUND}`} strokeWidth="2.5" />
    </g>

    {/* Wall panels */}
    <path d={`M0 ${EAVES}H${WALL_END}V${GROUND}H0Z`} fill="#fff" />
    <path d={range(40, WALL_END, 40).map((x) => `M${x} ${EAVES}V${GROUND}`).join('')} stroke="var(--line)" strokeWidth="2" />
    <path d={`M${WALL_END} ${EAVES}V${GROUND}`} stroke="var(--navy)" strokeWidth="3" />

    {/* Doors */}
    {[120, 320, 520].map((x) => (
      <g key={x}>
        <path d={`M${x} 566h120v114h-120z`} fill="var(--navy)" />
        <path d={`M${x + 8} 574h104v106h-104z`} fill="#dfe6e9" />
        <path d={`M${x + 8} 600h104M${x + 8} 627h104M${x + 8} 654h104`} stroke="var(--navy)" strokeOpacity=".35" strokeWidth="2" />
      </g>
    ))}
    <path d="M710 606h40v74h-40z" fill="var(--navy)" />

    {/* Roof panels */}
    <path d={`M0 ${ROOF}H${ROOF_END}V${EAVES + 4}H0Z`} fill="var(--green)" />
    <path d={range(20, ROOF_END, 20).map((x) => `M${x} ${ROOF}V${EAVES + 4}`).join('')} stroke="var(--green-deep)" strokeOpacity=".55" strokeWidth="2.5" />
    <path d={`M0 ${ROOF - 6}H${ROOF_END}v10H0Z`} fill="var(--green-deep)" />

    {/* Crane, as in the header of the company's website */}
    <g fill="none" stroke="var(--navy)" strokeWidth="3">
      <path d={`M1238 ${GROUND}V74M1266 ${GROUND}V74M1252 24 1238 74H1266Z`} />
      <polyline points={zigzag(96, GROUND, 28, 1238, 1266, true)} strokeWidth="2" />
      <path d="M1380 92H820M1380 74H1238M820 92 836 74H1238" />
      <polyline points={zigzag(836, 1238, 18, 74, 92)} strokeWidth="2" />
      <path d="M1252 24 960 74M1252 24 1366 74" strokeWidth="2" />
      <path d="M904 98V300M904 300 888 336M904 300 920 336" strokeWidth="2" />
    </g>
    <path d="M1328 92h46v44h-46zM1212 98h26v32h-26zM892 90h24v10h-24zM1218 668h68v12h-68zM899 292h10v12h-10z" fill="var(--navy)" />
    {/* The panel being lifted into place */}
    <path d="M884 336h40v180h-40z" fill="#fff" stroke="var(--navy)" strokeWidth="3" />
  </svg>
)
