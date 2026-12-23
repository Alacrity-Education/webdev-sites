import React from 'react'

/**
 * The first screen's drawing: the ground floor of a block, with the tiled eave, the shop windows and the
 * small canopies seen in the company's photos, and a 20-tonne lorry in the street.
 */
const Win: React.FC<{ x: number; w: number }> = ({ x, w }) => {
  const c = w / 3
  return (
    <g>
      <rect className="st-frame" height="176" width={w} x={x} y="118" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="st-glass" height="38" width={c - 10} x={x + i * c + 5} y="124" />
          <rect className="st-glass" height="116" width={c - 10} x={x + i * c + 5} y="172" />
        </g>
      ))}
    </g>
  )
}

const Door: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect className="st-frame" height="196" width="104" x={x} y="140" />
    <rect className="st-glass" height="180" width="40" x={x + 8} y="148" />
    <rect className="st-glass" height="180" width="40" x={x + 56} y="148" />
    <rect fill="url(#tiles-small)" height="20.5" transform={`translate(${x - 18} 112)`} width="140" />
    <rect className="st-step" height="10" width="128" x={x - 12} y="334" />
  </g>
)

const Wheel: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <circle className="st-tyre" cx={x} cy="366" r="27" />
    <circle className="st-hub" cx={x} cy="366" r="11" />
  </g>
)

export const Street: React.FC = () => (
  <div className="street">
    <svg
      aria-label="Desen: spații comerciale la parterul unui bloc, cu anunțul „De închiriat” în vitrină, și un camion de 20 de tone pe stradă"
      role="img"
      viewBox="0 0 1600 420"
    >
      <defs>
        <pattern height="36" id="tiles" patternUnits="userSpaceOnUse" width="40">
          <path className="st-tile" d="M0 0H40V18A20 18 0 0 1 0 18Z" />
          <path className="st-tile-line" d="M0 0V18M40 0V18" />
        </pattern>
        <pattern height="22" id="tiles-small" patternUnits="userSpaceOnUse" width="20">
          <path className="st-tile" d="M0 0H20V12A10 10 0 0 1 0 12Z" />
        </pattern>
      </defs>
      <rect className="st-wall" height="306" width="4000" x="-1200" y="34" />
      <rect className="st-shade" height="22" width="4000" x="-1200" y="34" />
      <rect fill="url(#tiles)" height="34.5" transform="translate(-1200 28)" width="4000" />
      <Win x={-620} w={240} />
      <Win x={-300} w={240} />
      <Win x={40} w={240} />
      <Door x={332} />
      <Win x={488} w={264} />
      <Door x={816} />
      <Win x={980} w={264} />
      <Door x={1296} />
      <Win x={1460} w={264} />
      <Door x={1776} />
      <Win x={1940} w={264} />
      <rect className="st-kerb" height="8" width="4000" x="-1200" y="340" />
      <rect className="st-road" height="80" width="4000" x="-1200" y="348" />
      <path
        className="st-hedge"
        d="M-900 342V300H-276Q-250 282 -226 300 -196 284 -172 300 -140 286 -118 300 -90 284 -66 300 -30 284 -8 300 22 284 48 300 80 284 104 300 136 284 160 300 192 286 216 300 246 282 270 300 292 298 292 320V342Z"
      />
      <g className="st-sign">
        <rect height="58" rx="3" width="196" x="522" y="198" />
        <text textAnchor="middle" x="620" y="236">
          De închiriat
        </text>
      </g>
      <g className="st-truck">
        <rect className="st-trailer" height="196" rx="4" width="600" x="924" y="136" />
        <text className="st-load" x="962" y="262">
          20 t
        </text>
        <rect className="st-chassis" height="16" width="650" x="870" y="334" />
        <path className="st-cab" d="M786 352V252L804 166Q808 150 826 150H908V352Z" />
        <path className="st-cab-glass" d="M808 246 821 178Q823 172 830 172H872V246Z" />
        <path className="st-cab-line" d="M784 274H908M886 172V352" />
        <rect className="st-light" height="12" rx="2" width="20" x="788" y="312" />
        <rect className="st-chassis" height="14" rx="3" width="112" x="778" y="342" />
        <Wheel x={842} />
        <Wheel x={984} />
        <Wheel x={1330} />
        <Wheel x={1394} />
        <Wheel x={1458} />
      </g>
    </svg>
  </div>
)
