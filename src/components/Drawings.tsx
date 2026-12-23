import React from 'react'

/** A tyre seen from the front, standing on y = 0, centred on x = 0; 80 wide, 220 high. */
const Tyre = () => (
  <g>
    <rect fill="#1c1c1e" height="220" rx="20" width="80" x="-40" y="-220" />
    <path d="M-15 -217V-3M15 -217V-3" stroke="#fff" strokeWidth="4" />
    <path
      d={Array.from({ length: 11 }, (_, i) => `M-40 ${-198 + i * 18}l15 6M40 ${-198 + i * 18}l-15 6M-6 ${-198 + i * 18}l12 5`).join('')}
      stroke="#fff"
      strokeWidth="2.5"
    />
  </g>
)

/** Spring, hub and lower arm on the right-hand side of a tyre at x = 0. */
const Arm = ({ reach = 150 }: { reach?: number }) => (
  <g fill="none" stroke="#1c1c1e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
    <path d="M40 -110h26M66 -146v78" strokeWidth="9" />
    <path d={`M70 -70L${reach} -84`} strokeWidth="8" />
    <path d="M70 -142L92 -150V-166" />
    <path d="M76 -166h32M76 -222h32" />
    <path d="M78 -172l28 8M78 -184l28 8M78 -196l28 8M78 -208l28 8M78 -220l28 8" stroke="#c0282d" strokeWidth="6" />
    <circle cx="70" cy="-70" fill="#fff" r="7" />
    <circle cx={reach} cy="-84" fill="#fff" r="7" />
  </g>
)

/** Front axle seen from the front. The wheels start a little out of line and settle upright. */
export const Axle = ({ width, left, className }: { width: number; left: number; className: string }) => {
  const half = width / 2 - left
  return (
    <svg aria-hidden="true" className={`axle ${className}`} viewBox={`0 0 ${width} 262`}>
      <g transform="translate(0 260)">
        <path d={`M${left + 60} -110H${width - left - 60}`} stroke="#1c1c1e" strokeWidth="9" />
        <path d={`M${left + 66} -96H${width - left - 66}`} stroke="#1c1c1e" strokeWidth="3" />
        <rect fill="#fff" height="58" rx="8" stroke="#1c1c1e" strokeWidth="5" width={half * 0.44} x={width / 2 - half * 0.22} y="-134" />
        <circle cx={width / 2} cy="-105" fill="none" r="13" stroke="#1c1c1e" strokeWidth="5" />
        {[1, -1].map((side) => (
          <g key={side} transform={`translate(${side === 1 ? left : width - left} 0) scale(${side} 1)`}>
            <Arm reach={half * 0.78} />
            <g className="settle">
              <Tyre />
            </g>
            <path d="M0 -258V0" stroke="#c0282d" strokeDasharray="12 8" strokeWidth="4" />
          </g>
        ))}
      </g>
    </svg>
  )
}

const Frame = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <svg aria-label={title} className="angle" role="img" viewBox="0 0 300 290">
    {children}
  </svg>
)
const ground = <path d="M20 272H280" stroke="#1c1c1e" strokeWidth="5" />
const dashed = { fill: 'none', stroke: '#1c1c1e', strokeDasharray: '9 7', strokeWidth: 3 }
const red = { fill: 'none', stroke: '#c0282d', strokeWidth: 5 }

/** Left wheel seen from the front, the car to its right: the outside is on the left. */
export const Camber = ({ tilt, title }: { tilt: number; title: string }) => (
  <Frame title={title}>
    {ground}
    <g transform="translate(120 270)">
      <g transform={`rotate(${tilt})`}>
        <Arm />
        <Tyre />
        <path d="M0 -262V0" {...red} />
      </g>
      <path d="M0 -266V0" {...dashed} stroke="#fff" strokeDasharray="none" strokeWidth="5" />
      <path d="M0 -266V0" {...dashed} />
    </g>
  </Frame>
)

/** Wheel seen from the side, the front of the car to the right. Positive: the top of the axis leans back. */
export const Caster = ({ tilt, title }: { tilt: number; title: string }) => (
  <Frame title={title}>
    {ground}
    <g transform="translate(150 178)">
      <circle fill="#fff" r="76" stroke="#1c1c1e" strokeWidth="32" />
      <circle fill="none" r="50" stroke="#1c1c1e" strokeWidth="4" />
      {[0, 72, 144, 216, 288].map((a) => (
        <path d="M0 -14V-48" key={a} stroke="#a9a9ad" strokeWidth="10" transform={`rotate(${a})`} />
      ))}
      <path d="M0 -168V92" {...dashed} stroke="#fff" strokeDasharray="none" strokeWidth="6" />
      <path d="M0 -168V92" {...dashed} />
      <path d="M0 -170V94" {...red} transform={`rotate(${tilt})`} />
      <circle fill="#c0282d" r="8" />
    </g>
    <path d="M222 30h50m-14 -11l14 11l-14 11" fill="none" stroke="#1c1c1e" strokeWidth="4" />
  </Frame>
)

/** Front wheels seen from above, the front of the car at the top. */
export const Toe = ({ turn, title }: { turn: number; title: string }) => (
  <Frame title={title}>
    <path d="M150 62V20m-11 14l11 -14l11 14" fill="none" stroke="#1c1c1e" strokeWidth="4" />
    <path d="M150 84V284" {...dashed} />
    <path d="M62 165H238" stroke="#1c1c1e" strokeWidth="8" />
    <rect fill="#fff" height="34" rx="6" stroke="#1c1c1e" strokeWidth="5" width="64" x="118" y="148" />
    {[1, -1].map((side) => (
      <g key={side} transform={`translate(${side === 1 ? 62 : 238} 165) scale(${side} 1)`}>
        <g transform={`rotate(${turn})`}>
          <rect fill="#1c1c1e" height="130" rx="14" width="46" x="-23" y="-65" />
          <path d="M-9 -63V63M9 -63V63" stroke="#fff" strokeWidth="3" />
          <path d="M0 -125V108" {...red} />
        </g>
        <path d="M0 -125V108" {...dashed} />
      </g>
    ))}
  </Frame>
)
