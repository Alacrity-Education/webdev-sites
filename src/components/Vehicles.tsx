import React from 'react'

/** Side views at one scale (40 units to a metre), all standing on the lower edge. */
const Wheel = ({ x, r }: { x: number; r: number }) => (
  <>
    <circle className="v-tyre" cx={x} cy={168 - r} r={r} />
    <circle className="v-hub" cx={x} cy={168 - r} r={r * 0.42} />
  </>
)
const vehicles: { name: string; w: number; art: React.ReactNode }[] = [
  {
    name: 'Autoturisme',
    w: 180,
    art: (
      <>
        <path d="M8 158Q4 158 4 153V138Q4 132 10 130L30 116Q35 112 42 112H88Q95 112 101 116L124 130 160 135Q176 138 176 148V153Q176 158 171 158Z" />
        <path className="v-glass" d="M22 130 36 119Q39 117 43 117H64V130ZM70 117H87Q92 117 97 120L112 130H70Z" />
        <Wheel r={13} x={38} />
        <Wheel r={13} x={142} />
      </>
    ),
  },
  {
    name: 'Autoutilitare',
    w: 224,
    art: (
      <>
        <path d="M8 156Q4 156 4 152V84Q4 78 10 78H150Q160 78 166 84L188 112 212 120Q220 123 220 132V152Q220 156 216 156Z" />
        <path className="v-glass" d="M142 88H157Q161 88 164 92L179 112H142Z" />
        <Wheel r={15} x={46} />
        <Wheel r={15} x={182} />
      </>
    ),
  },
  {
    name: 'Camioane',
    w: 312,
    art: (
      <>
        <path d="M4 40H226V136H4ZM4 140H240V148H4ZM234 62H282Q292 62 296 72L305 106Q307 110 307 116V148Q307 152 303 152H234Z" />
        <path className="v-glass" d="M260 72H279Q285 72 287 78L294 102H260Z" />
        <Wheel r={20} x={54} />
        <Wheel r={20} x={100} />
        <Wheel r={20} x={268} />
      </>
    ),
  },
  {
    name: 'Semiremorci',
    w: 470,
    art: (
      <>
        <path d="M4 14H466V126H4ZM4 130H440V138H4ZM352 138H361V162H369V168H344V162H352Z" />
        <Wheel r={20} x={56} />
        <Wheel r={20} x={102} />
        <Wheel r={20} x={148} />
      </>
    ),
  },
  {
    name: 'Remorci',
    w: 154,
    art: (
      <>
        <path d="M4 108H108V146H4ZM108 138 150 144V150L108 146ZM134 148H140V168H134Z" />
        <Wheel r={13} x={56} />
      </>
    ),
  },
  {
    name: 'Tractoare',
    w: 166,
    art: (
      <>
        <path d="M34 58H88Q92 58 93 62L98 100H146Q157 100 157 111V136H30V100L31 61Q31 58 34 58ZM116 72H122V102H116Z" />
        <path className="v-glass" d="M41 67H83L88 100H41Z" />
        <Wheel r={33} x={42} />
        <Wheel r={19} x={134} />
      </>
    ),
  },
]

/** What the inspection line takes, on one road. */
export const InspectionLane = () => (
  <ul className="lane">
    {vehicles.map((v) => (
      <li key={v.name} style={{ '--w': v.w } as React.CSSProperties}>
        <svg aria-hidden="true" viewBox={`0 0 ${v.w} 168`}>
          {v.art}
        </svg>
        <span>{v.name}</span>
      </li>
    ))}
  </ul>
)

export const TowTruck = () => (
  <svg aria-label="Desen: o platformă de tractare transportă un autoturism" className="tow" role="img" viewBox="0 100 940 320">
    <g fill="#fff">
      <path d="M668 140Q668 128 680 128H838Q860 128 868 148L908 248Q916 266 916 284V384H668Z" />
      <path d="M634 186H652V300H634ZM14 292H660V316H14Z" />
    </g>
    <path d="M60 316H690V344H60Z" fill="#b9c7e0" />
    <path d="M872 344H926V384H872Z" fill="#b9c7e0" />
    <path d="M724 160H812Q820 160 823 168L850 248H724Z" fill="#233a62" />
    <path d="M700 148V372M724 276h34" fill="none" stroke="#b9c7e0" strokeWidth="5" />
    <g fill="#f68c24">
      <path d="M742 108H812Q820 108 820 116V128H734V116Q734 108 742 108ZM896 292H916V322H896Z" />
      <path d="M14 298h52v12H14zM118 298h52v12h-52zM222 298h52v12h-52zM326 298h52v12h-52zM430 298h52v12h-52zM534 298h52v12h-52z" />
    </g>
    <path d="M540 240 636 222" stroke="#f68c24" strokeWidth="5" />
    <g transform="translate(86 -144.8) scale(2.6)">
      <path
        d="M8 158Q4 158 4 153V138Q4 132 10 130L30 116Q35 112 42 112H88Q95 112 101 116L124 130 160 135Q176 138 176 148V153Q176 158 171 158Z"
        fill="#9fb7e2"
      />
      <path d="M22 130 36 119Q39 117 43 117H64V130ZM70 117H87Q92 117 97 120L112 130H70Z" fill="#233a62" />
      <g fill="#182a4a" stroke="#305088" strokeWidth="2">
        <circle cx="38" cy="155" r="13" />
        <circle cx="142" cy="155" r="13" />
      </g>
      <g fill="#fff">
        <circle cx="38" cy="155" r="5" />
        <circle cx="142" cy="155" r="5" />
      </g>
    </g>
    <g fill="#182a4a" stroke="#305088" strokeWidth="6">
      <circle cx="196" cy="368" r="52" />
      <circle cx="808" cy="368" r="52" />
    </g>
    <g fill="#fff">
      <circle cx="196" cy="368" r="21" />
      <circle cx="808" cy="368" r="21" />
    </g>
  </svg>
)
