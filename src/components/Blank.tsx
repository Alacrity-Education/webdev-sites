import React from 'react'
import { Mark } from './Logo'

type Op = { key: string; label: string; href: string; at: [number, number]; anchor: 'start' | 'end'; hit: [number, number, number]; leader: string; dot: [number, number] }

/** The four operations the machines do, each on its own part of the sheet. */
const OPS: Op[] = [
  { key: 'colturi', label: 'Decupare colțuri', href: '/masini-de-decupat-colturi', at: [0, 32], anchor: 'start', hit: [-6, 0, 256], leader: 'M36 52V124H72', dot: [82, 124] },
  { key: 'stantare', label: 'Ștanțare', href: '/masini-de-stantat', at: [610, 32], anchor: 'end', hit: [474, 0, 142], leader: 'M548 52V232H424', dot: [414, 232] },
  { key: 'indoire', label: 'Îndoire', href: '/abkanturi-servo-electrice', at: [0, 498], anchor: 'start', hit: [-6, 464, 122], leader: 'M36 460V300H106', dot: [116, 300] },
  { key: 'taiere', label: 'Tăiere', href: '/ghilotine-servo-hidraulice', at: [610, 498], anchor: 'end', hit: [500, 464, 116], leader: 'M568 460V404H522', dot: [512, 404] },
]

/** First picture of the home page: a flat sheet before bending, with the company's mark punched through it. */
export const Blank: React.FC = () => (
  <svg aria-label="Desen: o tablă plană cu cele patru operații. Fiecare etichetă duce la utilajele potrivite." className="blank" role="group" viewBox="-6 0 622 512">
    <g aria-hidden="true">
      {/* the sheet: corners notched, sheared along the right edge */}
      <path className="b-sheet" d="M116 84H456V138H500V374H456V428H116V374H62V138H116z" />
      <path className="b-strip" d="M512 138h18v236h-18z" />
      <path className="b-cut" d="M506 112v290" />
      <path className="b-notch" d="M66 88h42v42h-42zM66 382h42v42h-42zM464 88h36v42h-36zM464 382h36v42h-36z" />
      <path className="b-bend" d="M116 138H456V374H116z" />
      <g className="b-hole" transform="translate(149 162)">
        <Mark />
      </g>
      <g className="b-hole">
        <circle cx="146" cy="111" r="9" />
        <circle cx="426" cy="111" r="9" />
        <circle cx="146" cy="401" r="9" />
        <circle cx="426" cy="401" r="9" />
        <rect height="14" rx="7" width="72" x="250" y="104" />
        <rect height="14" rx="7" width="72" x="250" y="394" />
      </g>
    </g>
    {OPS.map((o) => (
      <a className="b-op" href={o.href} key={o.key}>
        <rect fill="transparent" height="48" width={o.hit[2]} x={o.hit[0]} y={o.hit[1]} />
        <path className="b-leader" d={o.leader} />
        <circle className="b-dot" cx={o.dot[0]} cy={o.dot[1]} r="8" />
        <text textAnchor={o.anchor} x={o.at[0]} y={o.at[1]}>
          {o.label}
        </text>
      </a>
    ))}
  </svg>
)
