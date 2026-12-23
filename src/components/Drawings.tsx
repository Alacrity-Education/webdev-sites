import React from 'react'

/** Line drawings in one style: dark for what stands still, teal for what moves. */
export type Kind = 'batanta' | 'culisanta' | 'sectionala' | 'accesorii'

const SHAPES: Record<Kind, React.ReactNode> = {
  // From above: two leaves that swing open.
  batanta: (
    <>
      <path className="d-fix" d="M4 96h26M210 96h26" />
      <path className="d-post" d="M30 86h16v20H30zM194 86h16v20h-16z" />
      <path className="d-move" d="M46 96L88 34M194 96l-42-62" />
      <path className="d-dash" d="M88 34a75 75 0 0 1 33 62M152 34a75 75 0 0 0-33 62" />
    </>
  ),
  // From the front: the gate slides behind the fence.
  culisanta: (
    <>
      <path className="d-fix" d="M4 106h232" />
      <path className="d-post" d="M104 26h12v80h-12zM214 26h12v80h-12z" />
      <path className="d-move" d="M44 36h130v60H44zM66 36v60M88 36v60M130 36v60M152 36v60" />
      <path className="d-dash" d="M206 66h-20M194 58l-9 8 9 8" />
    </>
  ),
  // From the front: a door made of sections, going up.
  sectionala: (
    <>
      <path className="d-fix" d="M4 106h232M46 106V18h148v88" />
      <path className="d-move" d="M60 32h120v54H60zM60 50h120M60 68h120" />
      <path className="d-dash" d="M120 102V92M112 98l8-7 8 7" />
    </>
  ),
  // Two photocells and the beam between them.
  accesorii: (
    <>
      <path className="d-fix" d="M4 106h232" />
      <path className="d-post" d="M46 40h16v66H46zM178 40h16v66h-16z" />
      <path className="d-dash" d="M62 56h116" />
      <circle className="d-move" cx="54" cy="56" r="4" />
      <circle className="d-move" cx="186" cy="56" r="4" />
    </>
  ),
}

export const GateDrawing: React.FC<{ kind: Kind }> = ({ kind }) => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 240 120">
    {SHAPES[kind]}
  </svg>
)

/** Side view of a garage with the space above the opening marked. */
export const LintelDrawing = () => (
  <svg
    aria-label="Secțiune printr-un garaj: buiandrugul este spațiul dintre marginea de sus a golului și tavan. Ușa urcă pe șine și ajunge sub tavan."
    className="drawing lintel"
    role="img"
    viewBox="0 0 600 330"
  >
    <path className="d-solid" d="M20 14h400v22H20zM380 36h40v84h-40zM20 296h560v14H20z" />
    <path className="d-dash" d="M356 296V104q0-38-38-38H70" />
    <path className="d-move" d="M366 294v-44M366 244v-44M366 194v-44M366 144v-34" strokeWidth="8" />
    <path className="d-fix" d="M424 36h40M424 120h40M452 46v64M446 54l6-10 6 10M446 102l6 10 6-10" />
    <text x="474" y="86">
      buiandrug
    </text>
    <text x="70" y="96">
      șină
    </text>
    <text x="424" y="216">
      golul ușii
    </text>
  </svg>
)
