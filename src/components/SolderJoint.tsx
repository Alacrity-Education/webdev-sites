import React from 'react'

/**
 * The frame of the logo, opened up: the foot of the "L" is the circuit board and
 * a component stands on it, held by one soldered lead, seen from the side.
 */
export const SolderJoint: React.FC = () => (
  <svg
    aria-label="Desen: o componentă lipită pe placă, văzută din lateral, cu terminalul, lipitura și padul indicate."
    className="joint"
    role="img"
    viewBox="0 0 680 500"
  >
    <path className="j-corner" d="M76 0h604v500H480v-78h124V56H76z" />
    <path className="j-l" d="M0 0h76v422h404v78H0z" />
    <path className="j-solder" d="M262 410c46-8 72-44 80-112l26 82 40 30z" />
    <path className="j-solder" d="M428 384h20c4 14 12 22 30 26h-50z" />
    <path className="j-pad" d="M250 408h230v14H250z" />
    <path className="j-lead" d="M288 216h26c20 0 28 10 31 28l20 118c4 22 14 33 36 33h48" />
    <path className="j-body" d="M76 132h208l14 22v116l-14 22H76z" />
    <path className="j-line" d="M352 244h84M462 394l26-52M212 372l52 42" />
    <text className="j-light" x="90" y="223">
      Componentă
    </text>
    <text className="j-light" x="90" y="472">
      Placă
    </text>
    <text x="446" y="253">
      Terminal
    </text>
    <text x="474" y="332">
      Lipitură
    </text>
    <text x="146" y="368">
      Pad
    </text>
  </svg>
)
