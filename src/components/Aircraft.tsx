import React from 'react'

/** The logo's motif, an aircraft from above under a compass arc, drawn as a plan.
 *  The labels are families of parts named on the Capabilities page. Phones show the plan without labels. */
const LABELS: { lines: string[]; x: number; y: number; end?: boolean; to: string; dot: [number, number] }[] = [
  { lines: ['Avionics and', 'instruments'], x: 180, y: 226, end: true, to: 'M190 222H262L366 132', dot: [366, 132] },
  { lines: ['Engines and', 'engine components'], x: 180, y: 300, end: true, to: 'M190 296H240L276 306', dot: [276, 306] },
  { lines: ['Hydraulic', 'systems'], x: 180, y: 522, end: true, to: 'M190 518H214L246 414', dot: [246, 414] },
  { lines: ['Landing', 'gears'], x: 580, y: 226, to: 'M570 222H480L383 167', dot: [383, 167] },
  { lines: ['Airframe', 'components'], x: 580, y: 300, to: 'M570 296H545L500 246H396', dot: [396, 246] },
  { lines: ['Wheels', 'and brakes'], x: 580, y: 522, to: 'M570 518H520L428 402', dot: [428, 402] },
]

const point = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return `${(380 + r * Math.sin(a)).toFixed(1)} ${(396 - r * Math.cos(a)).toFixed(1)}`
}
const ticks = Array.from({ length: 19 }, (_, i) => -54 + i * 6)
  .filter((d) => d !== 0)
  .map((d) => `M${point(d, 360)}L${point(d, d % 18 ? 350 : 340)}`)
  .join('')

const Side = () => (
  <>
    <rect height="70" rx="11" width="38" x="263" y="284" />
    <path d="M263 296h38" />
    <path d="M356 278 128 426q-6 6-4 20l22 1 126-29h84z" />
    <path className="thin" d="M146 436 268 406h88M196 424l5 10M268 406l4 12M312 406v12M164 416l170-84" />
    <path d="M366 548 280 598q-5 4-4 14l92-10z" />
    <path className="thin" d="M284 604l84-13" />
    <path className="hidden-line" d="M324 384h7v24h-7zM335 384h7v24h-7z" />
  </>
)

export const Aircraft: React.FC = () => (
  <div className="plan">
    <svg aria-label="Plan of an airliner seen from above, with the parts we supply marked on it" role="img" viewBox="0 0 760 660">
      <path className="arc" d={`M${point(-54, 360)}A360 360 0 0 1 ${point(54, 360)}${ticks}`} />
      <path className="solid" d="M380 40l11 18h-22z" />
      <g className="compass">
        <text transform={`translate(${point(-45, 312)}) rotate(-45)`}>N</text>
        <text transform={`translate(${point(45, 312)}) rotate(45)`}>E</text>
      </g>
      <g className="body">
        <Side />
        <g transform="matrix(-1 0 0 1 760 0)">
          <Side />
        </g>
        <path d="M380 84c14 12 27 44 27 82v300c0 60-14 122-20 156q-7 14-14 0c-6-34-20-96-20-156V166c0-38 13-70 27-82z" />
        <path className="thin" d="M362 118q18-9 36 0l3 12q-21-9-42 0zM380 113v11M354 150h52M353 278h54M353 418h54" />
        <path d="M380 508q6 40 4 118h-8q-2-78 4-118z" />
        <path className="hidden-line" d="M376 156h8v20h-8z" />
      </g>
      <g className="labels">
        {LABELS.map((l) => (
          <g key={l.lines[0]}>
            <path d={l.to} />
            <circle cx={l.dot[0]} cy={l.dot[1]} r="4.5" />
            <text textAnchor={l.end ? 'end' : 'start'} x={l.x} y={l.y}>
              {l.lines.map((t, i) => (
                <tspan dy={i ? 22 : 0} key={t} x={l.x}>
                  {t}
                </tspan>
              ))}
            </text>
          </g>
        ))}
      </g>
    </svg>
  </div>
)
