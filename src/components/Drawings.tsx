import React from 'react'

const Arrow = ({ x1, x2, y }: { x1: number; x2: number; y: number }) => (
  <path className="dim" d={`M${x1} ${y}H${x2}M${x1 + 14} ${y - 7}L${x1} ${y}l14 7M${x2 - 14} ${y - 7}L${x2} ${y}l-14 7`} />
)

/** To scale, 1 unit = 1 cm: a 5.5 m scissor lift under a 7.3 m van, the two figures the firm gives. */
export const Lift = () => (
  <svg
    aria-label="Desen la scară: autoutilitară de 7,3 m pe un elevator-foarfecă de 5,5 m"
    className="lift"
    preserveAspectRatio="xMinYMid"
    role="img"
    viewBox="58 0 734 566"
  >
    <path className="dim" d="M60 14V60M790 14V205" />
    <Arrow x1={60} x2={790} y={30} />
    <path className="ext" d="M199 346V560M749 346V560" />
    <Arrow x1={199} x2={749} y={546} />
    <path className="floor" d="M58 500H792" />
    <path className="body" d="M66 300L60 290V96Q60 68 88 68H572Q606 68 628 92L694 164L756 182Q782 190 785 220L790 284Q790 300 774 300Z" />
    <path className="seam" d="M548 84V288M392 92V288M392 92H548M60 238H786" />
    <path className="glass" d="M566 96H588Q604 96 614 107L664 162H566Z" />
    <path className="glass" d="M572 184h26v7h-26zM412 184h26v7h-26z" />
    <path className="lamp" d="M752 196Q770 202 773 222H752Z" />
    <path className="lamp" d="M60 196h9v34h-9z" />
    <circle className="arch" cx="258" cy="296" r="43" />
    <circle className="arch" cx="690" cy="296" r="43" />
    {[258, 690].map((x) => (
      <g key={x}>
        <circle className="tyre" cx={x} cy="296" r="34" />
        <circle className="rim" cx={x} cy="296" r="20" />
        <circle className="tyre" cx={x} cy="296" r="6" />
      </g>
    ))}
    <g className="steel">
      <path d="M236 484L468 352M236 352L468 484M480 484L712 352M480 352L712 484" />
      <path className="plate" d="M199 330h550v18H199zM216 482h516v18H216z" />
    </g>
    <g className="pins">
      <circle cx="352" cy="418" r="7" />
      <circle cx="596" cy="418" r="7" />
    </g>
    <text x="425" y="38">
      până la 7,3 m
    </text>
    <text x="474" y="555">
      elevator 5,5 m
    </text>
  </svg>
)

/** The wheel from the front, leaning away from the vertical. */
export const Camber = () => (
  <svg aria-hidden="true" className="angle" viewBox="0 0 240 170">
    <path className="floor" d="M10 152H230" />
    <path className="dim dash" d="M120 12V152" />
    <g transform="rotate(12 120 152)">
      <rect className="tyre" height="124" rx="12" width="42" x="99" y="28" />
      <path className="mark" d="M120 14V152" />
      <rect className="hub" height="16" width="46" x="53" y="82" />
    </g>
    <path className="mark" d="M120 22A130 130 0 0 1 147 25" />
  </svg>
)

/** Two wheels of one axle from above, closer at the front than at the back. */
export const Toe = () => (
  <svg aria-hidden="true" className="angle" viewBox="0 0 240 170">
    <path className="hub" d="M56 78h128v12H56z" />
    <g transform="rotate(9 56 84)">
      <rect className="tyre" height="92" rx="9" width="30" x="41" y="38" />
      <path className="mark" d="M56 12V156" />
    </g>
    <g transform="rotate(-9 184 84)">
      <rect className="tyre" height="92" rx="9" width="30" x="169" y="38" />
      <path className="mark" d="M184 12V156" />
    </g>
    <path className="dim dash" d="M56 12V156M184 12V156" />
  </svg>
)
