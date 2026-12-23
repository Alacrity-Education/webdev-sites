import React from 'react'
import type { HallView } from '@/types'

/**
 * One drawing of an industrial hall with the six product groups in it. The home page shows all of it, numbered;
 * product pages show the part they are about.
 */
const VIEWS: Record<HallView, string> = {
  ridicat: '360 62 400 300',
  alimentare: '640 30 320 240',
  rulare: '34 62 200 150',
  radio: '600 325 200 150',
  posturi: '116 212 368 268',
  conveioare: '782 212 352 268',
}

const COIL = Array.from({ length: 73 }, (_, i) => {
  const a = (i / 24) * 2 * Math.PI
  const r = 2 + i / 6
  return `${(565 + r * Math.cos(a)).toFixed(1)} ${(168 + r * Math.sin(a)).toFixed(1)}`
}).join('L')

const Runway: React.FC<{ x: number; flip?: boolean }> = ({ x, flip }) => (
  <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
    <path className="h-steel" d={`M${x - 34} 176h64v10l-64 34z`} />
    <path className="h-navy" d={`M${x - 16} 141h32v6h-12v23h12v6h-32v-6h12v-23h-12z`} />
    <path className="h-rail" d={`M${x - 14} 141v-3l9-3v-4h-2v-7h14v7h-2v4l9 3v3z`} />
    <circle className="h-wheel" cx={x} cy="113" r="11" />
    <circle className="h-pale" cx={x} cy="113" r="3" />
    <path className="h-navy" d={`M${x - 20} 84h52v22h-52z`} />
  </g>
)

const Pin: React.FC<{ n: number; x: number; y: number }> = ({ n, x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="h-pin" data-n={n}>
      <circle r="17" />
      <text dy="6.5" textAnchor="middle">
        {n}
      </text>
    </g>
  </g>
)

/** What each part shows; without a view, everything. */
const PARTS: Record<HallView, string> = {
  ridicat: 'crane hoist festoon',
  alimentare: 'crane festoon',
  rulare: 'crane rails',
  radio: 'operator',
  posturi: 'bench',
  conveioare: 'conveyor',
}

export const Hall: React.FC<{ view?: HallView; className?: string }> = ({ view, className }) => {
  const has = (part: string) => !view || PARTS[view].split(' ').includes(part)
  return (
    <svg
      aria-hidden="true"
      className={`hall${className ? ` ${className}` : ''}`}
      preserveAspectRatio={view ? 'xMidYMid slice' : 'xMidYMax meet'}
      viewBox={view ? VIEWS[view] : '0 6 1200 482'}
    >
      {/* Structure */}
      <g className="h-line">
        <path d="M52 50L600 14l548 36M52 66h1096" />
        <path d="M52 66l137-25 137 25 137-34 137 34 137-34 137 34 137-25 137 25" strokeWidth="3" />
      </g>
      <path className="h-steel" d="M40 46h24v424H40zM1136 46h24v424h-24z" />
      <path className="h-floor" d="M-400 470h2000v200H-400z" />

      {/* 6 Suspended conveyor, on its own supports */}
      {has('conveyor') && (
        <g>
          <path className="h-steel" d="M808 240h10v230h-10zM1098 240h10v230h-10zM796 464h34v6h-34zM1086 464h34v6h-34z" />
          <path className="h-navy" d="M796 236h304v-9l26 14-26 14v-9H796z" />
          {[842, 898, 954, 1010, 1066].map((x, i) => (
            <g key={x}>
              <circle className="h-wheel" cx={x - 6} cy="250" r="5" />
              <circle className="h-wheel" cx={x + 6} cy="250" r="5" />
              <path className="h-rope" d={`M${x} 250v36`} />
              <path className={i % 2 ? 'h-orange' : 'h-part'} d={`M${x - 19} 286h38v44l-10 14h-18l-10-14z`} />
            </g>
          ))}
        </g>
      )}

      {/* 3 Runway rails */}
      {has('rails') && (
        <g>
          <Runway x={98} />
          <Runway flip x={1102} />
        </g>
      )}

      {/* 1 Bridge crane and hoist */}
      {has('crane') && (
        <g>
          <path className="h-orange" d="M104 82h992v22l-30 12H134l-30-12z" />
          <path className="h-under" d="M134 110h932v6H134z" />
          {has('hoist') && (
            <g>
              <path className="h-navy" d="M516 116h98v14h-98z" />
              <circle className="h-ring" cx="565" cy="168" r="31" />
              <path className="h-coil" d={`M${COIL}`} />
              <path className="h-navy" d="M590 130h20v52h-20z" />
              <path className="h-rope" d="M534.5 168v132" />
              <path className="h-orange" d="M523 298h23v24h-23z" />
              <path className="h-hook" d="M534.5 322v8a8 8 0 1 1-8 8" />
              <path className="h-rope" d="M534.5 346L474 384M534.5 346L595 384" />
              <path className="h-navy" d="M464 384h141v8H464zM464 420h141v8H464zM474 392h121v28H474z" />
              <path className="h-light" d="M484 397h16v18h-16zM508 397h16v18h-16zM532 397h16v18h-16zM556 397h16v18h-16z" />
            </g>
          )}
        </g>
      )}

      {/* 2 Festoon cable */}
      {has('festoon') && (
        <g>
          <path className="h-rope" d="M614 124h376" />
          <path className="h-cable" d={`M614 128${'q23.5 62 47 0'.repeat(8)}`} />
          {Array.from({ length: 8 }, (_, i) => (
            <path className="h-navy" d={`M${655 + i * 47} 120h12v10h-12z`} key={i} />
          ))}
        </g>
      )}

      {/* 4 Operator with a radio control */}
      {has('operator') && (
        <g>
          <path className="h-navy" d="M690 412h30l3 58h-13l-5-40-5 40h-13z" />
          <path className="h-body" d="M690 364q15-7 30 0l3 50h-36z" />
          <path className="h-arm" d="M712 372l-8 24-24 2" />
          <circle className="h-skin" cx="703" cy="347" r="11" />
          <path className="h-orange" d="M689 345a14 14 0 0 1 28 0z" />
          <path className="h-orange" d="M664 390l20-4 2 12-20 4z" />
          <path className="h-wave" d="M656 384a16 16 0 0 0 0 22M646 377a28 28 0 0 0 0 36" />
        </g>
      )}

      {/* 5 Workstation: light rail, balancers, bench */}
      {has('bench') && (
        <g>
          <path className="h-steel" d="M160 236h8v234h-8zM432 236h8v234h-8zM150 464h28v6h-28zM422 464h28v6h-28z" />
          <path className="h-orange" d="M148 230h304v12H148z" />
          {[
            [262, 326],
            [350, 300],
          ].map(([x, y]) => (
            <g key={x}>
              <path className="h-navy" d={`M${x! - 10} 242h20v8h-20z`} />
              <circle className="h-ring h-thin" cx={x} cy="266" r="14" />
              <path className="h-rope" d={`M${x} 280V${y}`} />
              <path className="h-navy" d={`M${x! - 7} ${y}h14v26l-5 5v16h-4v-16l-5-5z`} />
            </g>
          ))}
          <path className="h-navy" d="M204 398h192v9H204zM214 407h8v63h-8zM378 407h8v63h-8z" />
          <path className="h-part" d="M316 412h58v36h-58z" />
          <path className="h-rope" d="M316 430h58" />
          <path className="h-orange" d="M236 384h52v14h-52z" />
          <path className="h-steel" d="M320 376h44v22h-44z" />
        </g>
      )}

      {!view && (
        <g>
          <Pin n={1} x={492} y={170} />
          <Pin n={2} x={802} y={186} />
          <Pin n={3} x={158} y={160} />
          <Pin n={4} x={752} y={398} />
          <Pin n={5} x={204} y={292} />
          <Pin n={6} x={954} y={398} />
        </g>
      )}
    </svg>
  )
}
