import React from 'react'
import { getProducts } from '@/data/site'
import type { ProductId } from '@/types'

/** The line from a part of the house to its name, and where the name stands. */
const MARKS: Record<ProductId, { line: string; dot: [number, number]; at: [number, number]; anchor: 'start' | 'middle' | 'end' }> = {
  plase: { line: 'M450 150H640', dot: [450, 150], at: [650, 157], anchor: 'start' },
  rulouri: { line: 'M268 282H152', dot: [268, 282], at: [142, 289], anchor: 'end' },
  jaluzele: { line: 'M572 262H690', dot: [572, 262], at: [700, 269], anchor: 'start' },
  sticla: { line: 'M868 348V326', dot: [868, 348], at: [868, 314], anchor: 'middle' },
  grile: { line: 'M300 392H152', dot: [300, 392], at: [142, 399], anchor: 'end' },
  pervaze: { line: 'M242 489H152', dot: [242, 489], at: [142, 496], anchor: 'end' },
  ferestre: { line: 'M310 450V566', dot: [310, 450], at: [310, 590], anchor: 'middle' },
  usi: { line: 'M480 500V566', dot: [480, 500], at: [480, 590], anchor: 'middle' },
  garaj: { line: 'M775 500V566', dot: [775, 500], at: [775, 590], anchor: 'middle' },
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** A window: frame, sashes side by side, glass. */
const Win: React.FC<{ x: number; y: number; w: number; h: number; sashes?: number }> = ({ x, y, w, h, sashes = 1 }) => {
  const s = (w - 6) / sashes
  return (
    <>
      <rect className="d-frame" height={h} width={w} x={x} y={y} />
      {range(sashes).map((i) => (
        <rect className="d-glass" height={h - 18} key={i} width={s - 12} x={x + 3 + i * s + 6} y={y + 9} />
      ))}
    </>
  )
}

/** First screen: the front of a house that carries everything the company makes. Each name leads to its page.
 *  On narrow screens the names stand in a list under the drawing, where they can be read. */
export async function House() {
  const products = await getProducts()
  return (
    <div className="house">
      <svg aria-label="Produsele noastre pe fața unei case" role="group" viewBox="-62 0 1040 612">
        {/* Garage, with a glass balustrade on its roof */}
        <path className="d-wall" d="M640 392H910V540H640z" />
        <path className="d-roof" d="M640 376H918V394H640z" />
        {range(4).map((i) => (
          <React.Fragment key={i}>
            <rect className="d-pane" height="46" width="58" x={648 + i * 66} y="326" />
            <path className="d-clamp" d={`M${660 + i * 66} 368v8M${694 + i * 66} 368v8`} />
          </React.Fragment>
        ))}
        <rect className="d-panel" height="118" width="190" x="680" y="422" />
        <path className="d-thin" d="M680 451.500H870M680 481H870M680 510.500H870" />
        {/* The house */}
        <path className="d-wall" d="M190 200L415 38 640 200V540H190z" />
        <path className="d-roof" d="M415 18L680 209 668 226 415 44 162 226 150 209z" />
        {/* Insect screen */}
        <Win h={76} w={84} x={373} y={112} />
        <path className="d-mesh" d={[...range(9).map((i) => `M${386 + i * 7.25} 121V179`), ...range(8).map((i) => `M382 ${125 + i * 7}H448`)].join('')} />
        {/* Shutter, plain window, vertical blinds */}
        <Win h={92} w={100} x={235} y={250} />
        <rect className="d-accent" height="12" width="106" x="232" y="244" />
        <rect className="d-panel" height="50" width="92" x="239" y="256" />
        <path className="d-thin" d={range(6).map((i) => `M239 ${263 + i * 7.2}H331`).join('')} />
        <Win h={92} sashes={2} w={100} x={365} y={250} />
        <Win h={92} w={100} x={495} y={250} />
        {range(8).map((i) => (
          <rect className="d-slat" height="73" key={i} width="7" x={505.5 + i * 10.2} y="259.5" />
        ))}
        {/* Large window with its ventilation grille and sill */}
        <Win h={88} sashes={2} w={150} x={235} y={398} />
        <rect className="d-accent" height="9" width="66" x="277" y="388" />
        <rect className="d-accent" height="7" width="166" x="227" y="486" />
        {/* Entrance */}
        <rect className="d-frame" height="152" width="118" x="432" y="386" />
        <rect className="d-door" height="142" width="70" x="438" y="392" />
        <rect className="d-glass" height="110" width="14" x="482" y="404" />
        <path className="d-handle" d="M447 452v26" />
        <rect className="d-glass" height="136" width="28" x="516" y="395" />
        <rect className="d-step" height="6" width="136" x="423" y="534" />
        <path className="d-ground" d="M60 541H968" />
        <g className="house-names">
          {products.map((p) => {
            const m = MARKS[p.id]
            return (
              <a href={p.href} key={p.id}>
                <path className="d-lead" d={m.line} />
                <circle className="d-dot" cx={m.dot[0]} cy={m.dot[1]} r="4.5" />
                <text textAnchor={m.anchor} x={m.at[0]} y={m.at[1]}>
                  {p.label}
                </text>
              </a>
            )
          })}
        </g>
      </svg>
      <ul className="house-list">
        {products.map((p) => (
          <li key={p.id}>
            <a href={p.href}>{p.label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
