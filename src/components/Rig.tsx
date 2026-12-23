import type { ReactNode } from 'react'

const Wheel = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 284)`}>
    <circle r="46" fill="#14142b" />
    <circle r="25" fill="#add0e5" />
    <circle r="9" fill="#14142b" />
  </g>
)

/**
 * The first screen: a lorry whose trailer carries the title. On wide screens it is seen from the
 * side and runs in from the left edge; on phones it is seen from behind.
 */
export const Rig = ({ children }: { children: ReactNode }) => (
  <div className="hero">
    <svg className="disc" aria-hidden="true" viewBox="0 0 230 210"><use href="/brand/disc.svg#d" /></svg>
    <div className="rig">
      <div className="trailer"><div className="trailer-text">{children}</div></div>
      <svg className="axles" aria-hidden="true" viewBox="0 0 330 100">
        <g transform="translate(0 -230)"><path d="M0 230h330v22H0z" fill="#14142b" /><Wheel x={50} /><Wheel x={154} /><Wheel x={258} /></g>
      </svg>
      <svg className="tractor" aria-hidden="true" viewBox="0 -34 372 364">
        <path d="M20 240h330v28H20z" fill="#14142b" />
        <path d="M206 262V8q0-22 20-26l54-14q24-5 31 18l13 48 22 114q6 20 6 42v72z" fill="#2172a1" />
        <path d="M206 262V8q0-22 20-26l10-3v283z" fill="#1a5c83" />
        <path d="M252 78h50q8 0 10 7l20 73h-80z" fill="#d6e8f3" />
        <path d="M252 158h80M252 78v142M262 176h20" stroke="#124563" strokeWidth="4" fill="none" />
        <path d="M322 74h17q5 0 5 5v48q0 5-5 5h-6z" fill="#14142b" />
        <path d="M330 222h28q6 0 6 6v32q0 8-8 8h-26z" fill="#14142b" />
        <path d="M336 200h16v14h-14z" fill="#d6e8f3" />
        <path d="M222 268a58 58 0 0 1 116 0z" fill="#14142b" />
        <Wheel x={76} />
        <Wheel x={280} />
      </svg>
      <div className="rear" aria-hidden="true"><i /><i /></div>
    </div>
  </div>
)
