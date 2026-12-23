import React from 'react'

/** The street cut open: one fibre runs from the poles, through the duct and the pull chamber, into a
 *  building. Two drawings, because the wide one would be unreadable on a phone. Ground, duct and aerial
 *  cable continue far past the edges, so the picture fills any screen without being cropped. */

type Point = [number, number]
const FAR = 4000

const Pole: React.FC<{ x: number; top: number; ground: number; s?: number }> = ({ x, top, ground, s = 1 }) => (
  <g className="st-pole">
    <rect height={ground - top + 46 * s} width={10 * s} x={x - 5 * s} y={top} />
    <rect height={7 * s} width={72 * s} x={x - 36 * s} y={top + 16 * s} />
  </g>
)

/** Aerial cables: from pole to pole, sagging a little. */
const span = ([x1, y]: Point, x2: number, sag: number) => `M${x1} ${y}Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`

const Duct: React.FC<{ d: string; w: number }> = ({ d, w }) => (
  <>
    <path className="st-duct" d={d} strokeWidth={w} />
    <path className="st-duct-in" d={d} strokeWidth={w - 6} />
  </>
)

const Windows: React.FC<{ x: number[]; y: number[]; w: number; h: number }> = ({ x, y, w, h }) => (
  <>
    {y.flatMap((b) => x.map((a) => <rect className="st-window" height={h} key={`${a}-${b}`} width={w} x={a} y={b} />))}
  </>
)

const Wide = () => {
  const g = 262
  return (
    <svg aria-hidden="true" className="street street-wide" viewBox="0 0 1440 470">
      <rect className="st-soil" height={FAR} width={FAR * 2} x={-FAR} y={g} />
      <rect className="st-road" height="9" width={FAR * 2} x={-FAR} y={g} />
      {[-850, -510, -170, 170, 510].map((x) => (
        <Pole ground={g} key={x} top={34} x={x} />
      ))}
      {[-850, -510, -170, 170].map((x) => (
        <React.Fragment key={x}>
          <path className="st-copper" d={span([x, 82], x + 340, 24)} />
          <path className="st-fibre" d={span([x, 47], x + 340, 24)} />
        </React.Fragment>
      ))}
      {/* street cabinet */}
      <path className="st-fibre" d="M905 352V240" />
      <rect className="st-box" height="84" width="78" x="866" y={g - 84} />
      <path className="st-line" d="M905 184V252M896 214v12M914 214v12" />
      {/* building, cellar */}
      <rect className="st-wall" height="238" width="290" x="1080" y={g - 238} />
      <rect className="st-cellar" height="140" width="290" x="1080" y={g + 9} />
      <Windows h={34} w={34} x={[1172, 1236, 1300]} y={[44, 100, 156]} />
      <rect className="st-window" height="46" width="40" x="1233" y={g - 46} />
      {/* duct and pull chamber */}
      <Duct d="M538 250V322Q538 352 568 352H660M790 352H1080" w={26} />
      <rect className="st-chamber" height="122" width="136" x="660" y={g + 9} />
      <rect className="st-cover" height="9" width="68" x="694" y={g} />
      {/* the fibre */}
      <path className="st-fibre st-run" d="M510 47H532Q538 47 538 53V322Q538 352 568 352H666C700 352 700 376 728 376S756 352 790 352H1112" pathLength={1} />
      <path className="st-fibre st-run st-late" d="M1130 330V86M1130 86H1352M1130 142H1352M1130 198H1352" pathLength={1} />
      <rect className="st-box" height="62" width="38" x="1111" y="322" />
      <path className="st-line" d="M1119 336h22M1119 346h22M1119 356h22" />
      <g className="st-label">
        <text textAnchor="middle" x="340" y="152">Rețea aeriană pe stâlpi</text>
        <text textAnchor="middle" x="905" y="164">Echipament stradal</text>
        <text textAnchor="end" x="1062" y="64">Cablare structurată</text>
      </g>
      <g className="st-label st-below">
        <text textAnchor="end" x="516" y="358">Canalizație</text>
        <text textAnchor="middle" x="728" y="424">Cameră de tragere</text>
        <text textAnchor="middle" x="930" y="396">Microduct și fibră</text>
        <text x="1164" y="359">Repartitor</text>
      </g>
    </svg>
  )
}

const Narrow = () => {
  const g = 186
  return (
    <svg aria-hidden="true" className="street street-narrow" viewBox="0 0 390 350">
      <rect className="st-soil" height={FAR} width={FAR * 2} x={-FAR} y={g} />
      <rect className="st-road" height="7" width={FAR * 2} x={-FAR} y={g} />
      {[-260, -80, 100].map((x) => (
        <Pole ground={g} key={x} s={0.8} top={22} x={x} />
      ))}
      {[-260, -80].map((x) => (
        <React.Fragment key={x}>
          <path className="st-copper" d={span([x, 56], x + 180, 14)} />
          <path className="st-fibre" d={span([x, 32], x + 180, 14)} />
        </React.Fragment>
      ))}
      <rect className="st-wall" height="144" width="112" x="264" y={g - 144} />
      <rect className="st-cellar" height="96" width="112" x="264" y={g + 7} />
      <Windows h={22} w={20} x={[310, 342]} y={[56, 96]} />
      <rect className="st-window" height="32" width="26" x="323" y={g - 32} />
      <Duct d="M122 176V232Q122 252 142 252H160M232 252H264" w={20} />
      <rect className="st-chamber" height="92" width="76" x="158" y={g + 7} />
      <rect className="st-cover" height="7" width="40" x="176" y={g} />
      <path className="st-fibre st-run" d="M100 32H118Q122 32 122 36V232Q122 252 142 252H162C180 252 180 266 196 266S212 252 232 252H282" pathLength={1} />
      <path className="st-fibre st-run st-late" d="M290 236V86M290 86H366M290 126H366" pathLength={1} />
      <rect className="st-box" height="42" width="24" x="278" y="232" />
      <path className="st-line" d="M284 243h12M284 251h12" />
      <g className="st-label">
        <text x="140" y="42">Rețea aeriană</text>
        <text textAnchor="end" x="384" y="24">Cablare structurată</text>
      </g>
      <g className="st-label st-below">
        <text textAnchor="middle" x="195" y="318">Canalizație și cameră de tragere</text>
      </g>
    </svg>
  )
}

export const StreetSection = () => (
  <div
    aria-label="Desen: strada în secțiune. Un cablu de fibră optică vine pe stâlpi, coboară în canalizația subterană, trece printr-o cameră de tragere și ajunge la repartitorul dintr-o clădire și la fiecare etaj."
    className="street-wrap"
    role="img"
  >
    <Wide />
    <Narrow />
  </div>
)
