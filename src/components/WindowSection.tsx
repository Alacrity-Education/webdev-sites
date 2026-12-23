import Link from 'next/link'
import React from 'react'

/** Our own schematic drawing: the lower part of a PVC window cut through, seen from the side.
 *  Outside is on the left. Wide screens show all of it, phones the window and the start of the sill. */
const rect = (x: number, y: number, x2: number, y2: number) => `M${x} ${y}H${x2}V${y2}H${x}z`

const SASH = 'M289 160h46v58h136v232h-51v-54H289z'
const SASH_ROOMS = [
  rect(298, 170, 326, 214),
  rect(298, 224, 318, 300),
  rect(298, 308, 318, 387),
  rect(326, 228, 346, 387),
  rect(354, 228, 410, 366),
  rect(418, 228, 436, 387),
  rect(444, 228, 462, 300),
  rect(444, 308, 462, 387),
  rect(429, 396, 462, 441),
]
const FRAME = 'M230 340h55v92h127v88H230z'
const FRAME_ROOMS = [
  rect(239, 349, 257, 432),
  rect(265, 349, 276, 432),
  rect(239, 441, 257, 511),
  rect(265, 441, 285, 511),
  rect(293, 441, 350, 511),
  rect(358, 441, 377, 511),
  rect(385, 441, 403, 511),
]
const SILL_ROOMS = Array.from({ length: 21 }, (_, i) => rect(424 + i * 41, 479, 458 + i * 41, 505))

const Drawing = () => (
  <g className="ws">
    <path className="ws-wall" d="M230 523H1235V700H230z" />
    {/* Glass, held by the bead on the inner side */}
    <path className="ws-glass" d="M345-40h13v243h-13zM402-40h13v243h-13z" />
    <path className="ws-dark" d="M345 203h70v12h-70zM358 178h44v25h-44z" />
    <path className="ws-pvc" d="M423 218v-52q34 4 44 52z" />
    {/* Sash and fixed frame, steel in the middle room of each */}
    <path className="ws-pvc" d={FRAME} />
    <path className="ws-room" d={FRAME_ROOMS.join('')} />
    <path className="ws-steel" d="M298 446h47v60h-47z" />
    <path className="ws-pvc" d={SASH} />
    <path className="ws-room" d={SASH_ROOMS.join('')} />
    <path className="ws-steel" d="M360 362V234h44v128" />
    {/* Hardware in the groove between them */}
    <path className="ws-dark" d="M340 382h62v18h-14v24h-34v-24h-14z" />
    <circle className="ws-dark" cx="287" cy="352" r="6" />
    <circle className="ws-dark" cx="416" cy="437" r="6" />
    {/* Insect screen, outside */}
    <path className="ws-mesh" d="M184-40V334" />
    <path className="ws-pvc" d="M160 330h48v66h-48z" />
    <path className="ws-room" d={rect(169, 339, 199, 387)} />
    <path className="ws-clip" d="M208 372h22" />
    {/* Sill */}
    <path className="ws-pvc" d="M415 470H1290V552q0 9-9 9h-9q-9 0-9-9V514H415z" />
    <path className="ws-room" d={SILL_ROOMS.join('') + rect(1270, 514, 1283, 552)} />
  </g>
)

/** From each label to its part; the labels cover the outer end. */
const WIDE = 'M100 480H245M560 411H376M765 580V512'
const NARROW = 'M170 580V480H245M520 411H376M505 580V512'

const LABELS = [
  { id: 'plase', text: 'Plase de țânțari', href: '/distributie/plase-de-tantari' },
  { id: 'profile', text: 'Profile PVC', href: '/distributie/profile-pvc' },
  { id: 'feronerie', text: 'Feronerie', href: '/distributie#feronerie' },
  { id: 'glafuri', text: 'Glafuri', href: '/distributie/glafuri' },
]

export const WindowSection: React.FC = () => (
  <div className="section-drawing">
    <svg aria-hidden="true" className="ws-wide" viewBox="0 0 1400 620">
      <Drawing />
      <path className="ws-lead" d={WIDE} />
    </svg>
    <svg aria-hidden="true" className="ws-narrow" viewBox="70 90 520 520">
      <Drawing />
      <path className="ws-lead" d={NARROW} />
    </svg>
    <ul aria-label="Produsele din desen">
      {LABELS.map((l) => (
        <li className={`tag tag-${l.id}`} key={l.id}>
          <Link href={l.href}>{l.text}</Link>
        </li>
      ))}
    </ul>
  </div>
)
