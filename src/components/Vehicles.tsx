import React from 'react'

/** The three drivers the clinic names or examines: tram, taxi, lorry. Each stands on the bottom edge of its box. */
const Driver: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g fill="var(--deep)">
    <circle cx={x} cy={y} r="8" />
    <path d={`M${x - 14} ${y + 26}c0-10 6-15 14-15s14 5 14 15z`} />
  </g>
)
const Wheel: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <>
    <circle cx={x} cy={y} fill="var(--ink)" r={r} />
    <circle cx={x} cy={y} fill="#fff" r={r * 0.42} />
  </>
)
const GLASS = '#fff'

const Tram = () => (
  <svg aria-hidden="true" className="tram" viewBox="0 0 440 172">
    <path d="M196 34 222 6l26 28M206 6h32" fill="none" stroke="var(--ink)" strokeWidth="4" />
    <rect fill="var(--deep)" height="12" rx="3" width="150" x="146" y="30" />
    <path d="M22 40h372c18 0 27 12 32 34l10 52c2 14-4 22-16 22H22c-9 0-14-5-14-14V54c0-9 5-14 14-14z" fill="var(--brand)" />
    <path d="M8 118h425l3 12H8z" fill="var(--accent)" />
    {[26, 154, 206].map((x) => (
      <rect fill={GLASS} height="42" key={x} rx="4" width="44" x={x} y="56" />
    ))}
    {[82, 262].map((x) => (
      <g key={x}>
        <rect fill="var(--deep)" height="90" rx="3" width="60" x={x} y="52" />
        <rect fill={GLASS} height="76" rx="2" width="24" x={x + 4} y="57" />
        <rect fill={GLASS} height="76" rx="2" width="24" x={x + 32} y="57" />
      </g>
    ))}
    <path d="M338 56h52c10 0 15 6 18 16l7 26h-77z" fill={GLASS} />
    <Driver x={370} y={71} />
    {[56, 96, 332, 372].map((x) => (
      <Wheel key={x} r={14} x={x} y={158} />
    ))}
  </svg>
)

const Taxi = () => (
  <svg aria-hidden="true" className="taxi" viewBox="0 0 260 108">
    <rect fill="var(--ink)" height="15" rx="3" width="46" x="104" y="2" />
    <text fill="#fff" fontSize="11.5" fontWeight="700" textAnchor="middle" x="127" y="14">
      TAXI
    </text>
    <path d="M8 62c0-8 5-12 13-13l33-4 24-22c5-4 10-6 16-6h62c9 0 15 3 21 9l22 21 38 6c11 2 16 9 16 19v14c0 5-3 8-8 8H16c-5 0-8-3-8-8z" fill="var(--accent)" />
    <path d="M70 46 88 29c3-2 6-3 9-3h24v20zM131 26h23c6 0 10 2 14 6l14 14h-51z" fill={GLASS} />
    <g transform="translate(152 35) scale(.42)">
      <Driver x={0} y={0} />
    </g>
    <path d="M70 46h112v2H70z" fill="var(--deep)" />
    <Wheel r={18} x={62} y={90} />
    <Wheel r={18} x={202} y={90} />
  </svg>
)

const Lorry = () => (
  <svg aria-hidden="true" className="lorry" viewBox="0 0 400 176">
    <rect fill="#fff" height="122" rx="4" stroke="var(--brand)" strokeWidth="4" width="260" x="6" y="14" />
    <path d="M6 100h260v14H6z" fill="var(--brand)" />
    <path d="M276 50c0-6 4-10 10-10h52c8 0 13 3 17 10l22 40c10 3 15 9 15 20v28c0 5-3 8-8 8H276z" fill="var(--brand)" />
    <path d="M296 54h38c5 0 8 2 11 6l18 32h-67z" fill={GLASS} />
    <Driver x={325} y={66} />
    <path d="M6 136h386v12H6z" fill="var(--ink)" />
    {[56, 104, 334].map((x) => (
      <Wheel key={x} r={22} x={x} y={154} />
    ))}
  </svg>
)

export const Road = () => (
  <div className="road">
    <div className="wrap">
      <Lorry />
      <Taxi />
      <Tram />
    </div>
  </div>
)
