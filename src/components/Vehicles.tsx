/**
 * Side views at one scale, 40 units to the metre, all driving to the right.
 * Colours come from CSS: --v-body (cab, wheels, chassis), --v-box (load space), --v-glass, --v-load.
 */
const H = 164

const Wheel = ({ x, r }: { x: number; r: number }) => (
  <g>
    <circle cx={x} cy={H - r} r={r + 3.5} className="v-gap" />
    <circle cx={x} cy={H - r} r={r} className="v-tyre" />
    <circle cx={x} cy={H - r} r={r * 0.45} className="v-hub" />
  </g>
)

const Tractor = () => (
  <g>
    <path className="v-body" d="M440 130h222v14H440z" />
    <path className="v-body" d="M566 144V34q0-8 8-10l54-13q10-2 13 8l20 58q3 8 3 16v43q0 8-8 8z" />
    <path className="v-glass" d="M612 40l22-3q5-1 7 5l13 38h-42z" />
    <path className="v-seam" d="M602 40v88" />
    <Wheel x={476} r={20} />
    <Wheel x={622} r={20} />
  </g>
)

const TrailerWheels = () => (
  <g>
    <path className="v-body" d="M4 118h542v8H4zM360 126h10v24h-10zM60 126h150v14H60z" />
    <Wheel x={84} r={20} />
    <Wheel x={135} r={20} />
    <Wheel x={186} r={20} />
  </g>
)

/** Pallets seen behind the half-open curtain. */
const LOAD = [[162, 62], [216, 40], [270, 74], [324, 52]]

const drawings = {
  expres: {
    width: 256,
    art: (
      <g>
        <path className="v-box" d="M6 144V66q0-10 10-10h142q14 0 23 9l27 29 34 9q11 3 11 15v20q0 6-6 6z" />
        <path className="v-glass" d="M156 66h6q8 0 13 5l22 23h-41z" />
        <path className="v-line" d="M148 58v86M92 58v86M14 104h188" />
        <path className="v-body" d="M4 138h249v6q0 4-4 4H8q-4 0-4-4z" />
        <path className="v-lamp" d="M240 106q9 3 11 11h-9z" />
        <Wheel x={52} r={15} />
        <Wheel x={204} r={15} />
      </g>
    ),
  },
  grupaj: {
    width: 668,
    art: (
      <g>
        <path className="v-box" d="M4 4h542v114H4z" />
        <path className="v-inside" d="M154 12h230v106H154z" />
        {LOAD.map(([x, h]) => (
          <g key={x}>
            <path className="v-load" d={`M${x} ${110 - h}h48v${h}h-48z`} />
            <path className="v-wood" d={`M${x} 111h48v7h-48z`} />
          </g>
        ))}
        <path className="v-line" d="M136 12v106M142 12v106M148 12v106M154 12v106M384 12v106M390 12v106M396 12v106M402 12v106M4 12h542" />
        <TrailerWheels />
        <Tractor />
      </g>
    ),
  },
  adr: {
    width: 308,
    art: (
      <g>
        <path className="v-box" d="M4 26h208v96H4z" />
        <path className="v-line" d="M56 26v96M160 26v96M4 34h208" />
        <path className="v-sign" d="M108 50l26 26-26 26-26-26z" />
        <path className="v-body" d="M4 122h296v14H4z" />
        <path className="v-body" d="M222 136V58q0-8 8-8h38q8 0 11 7l17 38q6 3 7 10v25q0 6-6 6z" />
        <path className="v-glass" d="M246 60h20q4 0 6 4l13 30h-39z" />
        <Wheel x={56} r={16} />
        <Wheel x={264} r={16} />
      </g>
    ),
  },
  frigorific: {
    width: 668,
    art: (
      <g>
        <path className="v-box" d="M4 4h542v114H4z" />
        <path className="v-line" d="M4 14h542M4 108h542" />
        <path className="v-body" d="M546 16h14v58h-14z" />
        <g className="v-flake" transform="translate(275 61)">
          {[0, 60, 120].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0-34V34M-9-29l9 9 9-9M-9 29l9-9 9 9" />
          ))}
        </g>
        <TrailerWheels />
        <Tractor />
      </g>
    ),
  },
} as const

export type VehicleName = keyof typeof drawings

export const Vehicle = ({ name }: { name: VehicleName }) => (
  <svg className={`vehicle vehicle-${name}`} viewBox={`0 0 ${drawings[name].width} ${H}`} aria-hidden="true" focusable="false">
    {drawings[name].art}
  </svg>
)
