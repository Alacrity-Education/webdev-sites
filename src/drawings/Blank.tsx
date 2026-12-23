import React from 'react'

/* A box laid flat, as it leaves the factory: solid lines are cut, dashed red lines are folded. */
const TAB = 36
const [L, W] = [306, 196]
const BODY = 196
const FLAP = W / 2
const X = 6 + TAB
const [TOP, BOTTOM] = [6 + FLAP, 6 + FLAP + BODY]
const SLOT = 4
const panels = [L, W, L, W].reduce<{ x: number; w: number }[]>((all, w) => {
  const last = all.at(-1)
  return [...all, { x: last ? last.x + last.w : X, w }]
}, [])
const END = X + 2 * (L + W)

const outline = () => {
  let d = `M${X} ${TOP}`
  panels.forEach(({ x, w }, i) => {
    d += `L${x + (i ? SLOT : 0)} ${TOP}V6H${x + w - (i < 3 ? SLOT : 0)}V${TOP}`
  })
  d += `V${BOTTOM}`
  ;[...panels].reverse().forEach(({ x, w }, i) => {
    d += `L${x + w - (i ? SLOT : 0)} ${BOTTOM}V${BOTTOM + FLAP}H${x + (i < 3 ? SLOT : 0)}V${BOTTOM}`
  })
  return `${d}L6 ${BOTTOM - 16}V${TOP + 16}Z`
}

const Upright = ({ x, y }: { x: number; y: number }) => (
  <g className="ink-navy" transform={`translate(${x} ${y})`}>
    <path d="M14 0 28 18H19V52H9V18H0ZM50 0 64 18H55V52H45V18H36ZM0 60H64V65H0Z" />
  </g>
)

const Umbrella = ({ x, y }: { x: number; y: number }) => (
  <g className="ink-red" transform={`translate(${x} ${y})`}>
    <path d="M0 30C2 10 16 2 32 2S62 10 64 30C58 25 49 25 43 30 38 25 26 25 21 30 15 25 6 25 0 30Z" />
    <path d="M32 28V56A7 7 0 0 1 18 56" fill="none" stroke="currentColor" strokeWidth="4.5" />
  </g>
)

/** `print` shows what two colours can do on the box; `work` names the operations. */
export const Blank: React.FC<{ mode: 'print' | 'work' }> = ({ mode }) => {
  const logo = { x: X + 38, y: TOP + 50, width: L - 76, height: ((L - 76) * 212) / 500 }
  const third = panels[2]!
  const middle = third.x + third.w / 2
  return (
    <svg aria-hidden="true" className={`blank blank-${mode}`} viewBox={`0 0 ${END + 6} ${BOTTOM + FLAP + 6}`}>
      <path className="blank-board" d={outline()} />
      <path
        className="blank-crease"
        d={`M${X} ${TOP}H${END}M${X} ${BOTTOM}H${END}M${X} ${TOP}V${BOTTOM}${panels
          .slice(1)
          .map((p) => `M${p.x} ${TOP}V${BOTTOM}`)
          .join('')}`}
      />
      {mode === 'print' ? (
        <>
          <image href="/tipar-rosu.svg" {...logo} />
          <image href="/tipar-albastru.svg" {...logo} />
          <Upright x={panels[1]!.x + W / 2 - 32} y={TOP + 65} />
          <g className="blank-yours" textAnchor="middle">
            <text className="ink-navy" x={middle} y={TOP + 74}>
              Aici,
            </text>
            <text className="ink-red" x={middle} y={TOP + 109}>
              logo-ul
            </text>
            <text className="ink-navy" x={middle} y={TOP + 144}>
              dumneavoastră
            </text>
          </g>
          <Umbrella x={panels[3]!.x + W / 2 - 32} y={TOP + 66} />
        </>
      ) : (
        <g className="blank-marks">
          {[
            [X + L / 2, 6],
            [X + L / 2, TOP],
            [X + L, TOP - 46],
            [X - 18, (TOP + BOTTOM) / 2],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${Math.max(y!, 24)})`}>
              <circle r="21" />
              <text dy=".35em" textAnchor="middle">
                {i + 1}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}
