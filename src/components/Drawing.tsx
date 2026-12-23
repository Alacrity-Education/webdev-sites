/**
 * Front views of the goods on a shelf, drawn like the mark in the company's logo:
 * black shapes, a white outline, a white reflection. Not to scale. The shelf is the line y = 200.
 */
const K = '#17191b'

const Pipe = ({ x, y, r = 28 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 28})`}>
    <circle r="28" fill={K} />
    <circle r="24" fill="none" stroke="#fff" strokeWidth="2.5" />
    <path fill="#fff" d="M-23 7C-13 10 0 9 11 5c-5 4-6 8-3 10 4 3 8 1 12-2-4 8-11 12-20 12-12 0-21-7-23-18z" />
  </g>
)

/** A closed square section with the logo's slanted reflection. */
const Box = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill={K} d={`M0 0h${w}v${h}H0z`} />
    <path fill="none" stroke="#fff" strokeWidth="2.5" d={`M5 5h${w - 10}v${h - 10}H5z`} />
    <path fill="#fff" d={`M6 ${h - 6} ${w - 6} ${h * 0.58}V${h - 6}z`} />
  </g>
)

const Pipes = () => (
  <>
    {[48, 104, 160, 216].map((x) => <Pipe key={x} x={x} y={172} />)}
    {[76, 132, 188].map((x) => <Pipe key={x} x={x} y={123.5} />)}
    {[104, 160].map((x) => <Pipe key={x} x={x} y={75} />)}
    <Pipe x={132} y={26.5} />
  </>
)

/** A ball valve with its lever, and an elbow with a collar at each end. */
const Fittings = () => (
  <>
    <path fill={K} d="M62 128V98l-8-6 9-20 88-38q12-4 17 6t-6 16L84 90v38z" />
    <path stroke="#fff" strokeWidth="2.5" d="M70 81 156 45" />
    <path fill={K} d="M4 124h26v10h14c10-14 48-14 58 0h14v-10h26v76h-26v-10h-14c-10 14-48 14-58 0H30v10H4z" />
    <path stroke="#fff" strokeWidth="2.5" d="M12 131v62M21 131v62M125 131v62M134 131v62" />
    <path fill="none" stroke="#fff" strokeWidth="5" d="M40 146h12c8-10 34-10 42 0h12" />
    <path fill={K} d="M156 174h6c0-52 24-78 72-78v-8h26v66h-26v-6c-14 0-20 8-20 26h6v26h-64z" />
    <path stroke="#fff" strokeWidth="2.5" d="M162 183h52M162 192h52M242 94v54M251 94v54" />
    <path fill="none" stroke="#fff" strokeWidth="5" d="M173 168c2-36 20-57 54-60" />
  </>
)

/** A panel radiator with its valve. */
const Radiator = () => (
  <>
    <path fill={K} d="M10 44h222v140H10z" />
    <path fill="#fff" d="M15 57h212v114H15z" />
    <path fill="none" stroke={K} strokeWidth="4" d="M32 66v96M50 66v96M68 66v96M86 66v96M104 66v96M122 66v96M140 66v96M158 66v96M176 66v96M194 66v96M212 66v96" />
    <path stroke="#fff" strokeWidth="2.5" d="M18 50.5h206M18 177.5h206" />
    <path fill={K} d="M36 184h14v16H36zM192 184h14v16h-14zM232 148h12v-8h16v34h-16v-8h-12z" />
    <path stroke="#fff" strokeWidth="2.5" d="M249 146v22" />
  </>
)

/** Hollow sections, U and I profiles, angles, flat bars and rebar, all seen from the end. */
const Steel = () => (
  <>
    <Box x={6} y={146} w={54} h={54} />
    <Box x={62} y={146} w={54} h={54} />
    <Box x={6} y={108} w={110} h={36} />
    <path fill={K} d="M20 44h82v62H88V60H34v46H20z" />
    <path fill="none" stroke="#fff" strokeWidth="2.5" d="M27 101V52h68v49" />
    <path fill={K} d="M130 60h70v16h-26v108h26v16h-70v-16h26V76h-26z" />
    <path fill="none" stroke="#fff" strokeWidth="2.5" d="M137 68h56M165 72v116M137 192h56" />
    <path fill={K} d="M212 124h13v63h35v13h-48z" />
    <path fill="none" stroke="#fff" strokeWidth="2.5" d="M218.5 130v63.5H254" />
    <Pipe x={239} y={173} r={13} />
    <path fill={K} d="M208 108h54v13h-54zM208 93h54v13h-54z" />
    <path stroke="#fff" strokeWidth="2.5" d="M214 114.5h42M214 99.5h42" />
  </>
)

const wave = (y: number) => `M4 ${y}q17-26 34 0t34 0 34 0 34 0`
/** Corrugated sheets in a stack, and a roll of wire fence. */
const Roof = () => (
  <>
    {[189, 167, 145, 123].map((y) => (
      <g key={y} fill="none">
        <path stroke={K} strokeWidth="16" d={wave(y)} />
        <path stroke="#fff" strokeWidth="2.5" d={wave(y - 2)} />
      </g>
    ))}
    <path fill={K} d="M160 40q0-14 50-14t50 14v146q0 14-50 14t-50-14z" />
    <path fill="none" stroke="#fff" strokeWidth="2.5" d="M165 62l90 60M165 92l90 60M165 122l90 60M165 152l58 40M203 56l52 34M255 62l-90 60M255 92l-90 60M255 122l-90 60M255 152l-58 40M217 56l-52 34" />
    <ellipse cx="210" cy="40" rx="45" ry="9" fill="#fff" />
    <ellipse cx="210" cy="40" rx="28" ry="4.5" fill={K} />
  </>
)

const drawings: Record<string, () => React.JSX.Element> = { tevi: Pipes, fitinguri: Fittings, incalzire: Radiator, otel: Steel, acoperis: Roof }

export const Drawing = ({ id }: { id: string }) => {
  const Shape = drawings[id]!
  return <svg viewBox="0 0 264 200" className="drawing" aria-hidden="true"><Shape /></svg>
}
