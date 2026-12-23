import React from 'react'
import { ARC_BOTTOM, ARC_TOP } from './Logo'

/** A junction box taken apart, drawn in isometric view between the two arcs of the logo.
 *  Bottom to top: housing, terminal strip, lid, screws. On load the parts lift off one another (see .asm-* in globals.css). */

const CX = 320
const CY = 512
type P3 = [x: number, y: number, z: number]
const at = ([x, y, z]: P3) => `${(CX + (x - y) * 0.866).toFixed(1)} ${(CY + (x + y) / 2 - z).toFixed(1)}`
const poly = (...p: P3[]) => `M${p.map(at).join('L')}Z`
/** Maps a circle drawn in a horizontal plane onto the screen. */
const flat = (x: number, y: number, z: number) => `matrix(.866 .5 -.866 .5 ${at([x, y, z])})`

const top = (x: number, y: number, z: number, cx = 0) => poly([cx - x, -y, z], [cx + x, -y, z], [cx + x, y, z], [cx - x, y, z])
const left = (x: number, y: number, z0: number, z1: number, cx = 0) => poly([cx - x, y, z0], [cx + x, y, z0], [cx + x, y, z1], [cx - x, y, z1])
const right = (x: number, y: number, z0: number, z1: number, cx = 0) => poly([cx + x, -y, z0], [cx + x, y, z0], [cx + x, y, z1], [cx + x, -y, z1])

const X = 122
const Y = 94
const HOUSING = 74
const STRIP = 128
const LID = 252
const SCREW = 304
const CORNERS: [number, number][] = [[-108, -80], [108, -80], [-108, 80], [108, 80]]
const TERMINALS = [-76, -38, 0, 38, 76]

const Box: React.FC<{ x: number; y: number; z0: number; z1: number; cx?: number; kind: string }> = ({ x, y, z0, z1, cx, kind }) => (
  <>
    <path className={`${kind}-left`} d={left(x, y, z0, z1, cx)} />
    <path className={`${kind}-right`} d={right(x, y, z0, z1, cx)} />
    <path className={`${kind}-top`} d={top(x, y, z1, cx)} />
  </>
)

const Axis: React.FC<{ from: number; to: number; corners: [number, number][] }> = ({ from, to, corners }) => (
  <path className="asm-axis" d={corners.map(([x, y]) => `M${at([x, y, from])}L${at([x, y, to])}`).join('')} />
)

export const Assembly: React.FC = () => {
  const ix = X - 13
  const iy = Y - 13
  return (
    <svg aria-label="Desen ilustrativ: o doză electrică de joncțiune desfăcută în carcasă, bornă, capac și șuruburi" className="asm" role="img" viewBox="0 0 640 652">
      <path className="logo-arc" d={ARC_TOP} />
      <path className="logo-arc" d={ARC_BOTTOM} transform="translate(0 416)" />

      {/* Housing: outside, floor, the two inner walls that can be seen, rim */}
      <Box kind="blue" x={X} y={Y} z0={0} z1={HOUSING} />
      <path className="in-floor" d={top(ix, iy, HOUSING)} />
      <path className="in-left" d={poly([-ix, -iy, HOUSING], [-ix, iy, HOUSING], [-ix, iy, 8], [-ix, -iy, 8])} clipPath="url(#asm-mouth)" />
      <path className="in-right" d={poly([-ix, -iy, HOUSING], [ix, -iy, HOUSING], [ix, -iy, 8], [-ix, -iy, 8])} clipPath="url(#asm-mouth)" />
      <clipPath id="asm-mouth">
        <path d={top(ix, iy, HOUSING)} />
      </clipPath>
      {CORNERS.map(([x, y]) => (
        <circle className="hole" key={`${x}${y}`} r="4.5" transform={flat(x, y, HOUSING)} />
      ))}
      {/* Cable entries */}
      {[-54, 0, 54].map((x) => (
        <g key={x} transform={`matrix(.866 .5 0 1 ${at([x, Y, 36])})`}>
          <circle className="gland" r="18" />
          <circle className="gland-hole" r="10.5" />
        </g>
      ))}
      <g transform={`matrix(-.866 .5 0 1 ${at([X, 0, 36])})`}>
        <circle className="gland" r="23" />
        <circle className="gland-hole" r="14" />
      </g>

      <Axis corners={CORNERS.slice(0, 3)} from={HOUSING} to={LID} />

      <g className="asm-strip">
        <Box kind="steel" x={102} y={34} z0={STRIP} z1={STRIP + 5} />
        {TERMINALS.map((cx) => (
          <g key={cx}>
            <Box cx={cx} kind="red" x={17.5} y={26} z0={STRIP + 5} z1={STRIP + 42} />
            {[-13, 13].map((y) => (
              <g key={y} transform={flat(cx, y, STRIP + 42)}>
                <circle className="screw-face" r="8" />
                <path className="slot" d="M-5 0H5" />
              </g>
            ))}
          </g>
        ))}
      </g>

      <Axis corners={CORNERS.slice(3)} from={HOUSING} to={LID} />

      <g className="asm-lid">
        <Box kind="blue" x={X} y={Y} z0={LID} z1={LID + 16} />
        <path className="lid-line" d={top(X - 30, Y - 30, LID + 16)} />
        {CORNERS.map(([x, y]) => (
          <circle className="hole" key={`${x}${y}`} r="4.5" transform={flat(x, y, LID + 16)} />
        ))}
      </g>

      <Axis corners={CORNERS} from={LID + 16} to={SCREW} />

      <g className="asm-screws">
        {CORNERS.map(([x, y]) => {
          const [sx, sy] = at([x, y, SCREW]).split(' ').map(Number) as [number, number]
          return (
            <g key={`${x}${y}`}>
              <path className="screw-body" d={`M${sx - 4} ${sy - 22}V${sy - 2}L${sx} ${sy + 3}L${sx + 4} ${sy - 2}V${sy - 22}Z`} />
              <path className="screw-side" d={`M${sx - 11} ${sy - 28}V${sy - 23}A11 6.4 0 0 0 ${sx + 11} ${sy - 23}V${sy - 28}Z`} />
              <g transform={flat(x, y, SCREW + 28)}>
                <circle className="screw-face" r="9" />
                <path className="slot" d="M-5.5 0H5.5M0-5.5V5.5" />
              </g>
            </g>
          )
        })}
      </g>
    </svg>
  )
}
