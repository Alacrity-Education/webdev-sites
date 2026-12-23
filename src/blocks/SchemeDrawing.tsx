import React from 'react'

const Valve: React.FC<{ x: number; y: number; up?: boolean }> = ({ x, y, up }) => (
  <path d="M-11-8V8L11-8V8z" transform={`translate(${x} ${y})${up ? ' rotate(90)' : ''}`} />
)
/** Instrument symbol: a circle with its letters. */
const Tag: React.FC<{ x: number; y: number; children: string }> = ({ x, y, children }) => (
  <>
    <circle cx={x} cy={y} r="17" />
    <text x={x} y={y + 5}>
      {children}
    </text>
  </>
)

/** A fuel depot with its loading bay, drawn for this website. One group per discipline; the colours are in globals.css. */
export const SchemeDrawing: React.FC = () => (
  <svg aria-hidden="true" className="scheme-svg" viewBox="0 0 1200 392">
    <path className="ground" d="M0 331H1200" />

    {/* Loading bay, truck and buildings: the same for every discipline */}
    <g className="ly">
      <path d="M868 331V170M1062 331V170M852 170H1078L1062 152H868z" />
      <path d="M1016 322V262h26l16 28v32z" />
      <path className="solid" d="M1024 270h15l10 18h-25z" />
      <rect height="62" rx="24" width="128" x="882" y="252" />
      <path d="M880 322H1062" />
      <circle cx="908" cy="322" r="13" />
      <circle cx="940" cy="322" r="13" />
      <circle cx="1040" cy="322" r="13" />
      <path d="M582 331V262H676V331M574 262H684" />
      <path d="M478 331V270H552V331M470 270H560" />
    </g>

    <g className="ly ly-mediu">
      <path d="M22 331V300H32V331M322 331V300H332V331" />
      <path d="M22 343H332" strokeDasharray="3 7" />
      <path className="nofill" d="M972 252V206H1096V346H1118V318" />
      <path d="M1104 318V250a14 14 0 0 1 28 0V318zM1144 318V250a14 14 0 0 1 28 0V318z" />
      <path d="M1118 236V222H1158V236M1104 268H1132M1104 300H1132M1144 268H1172M1144 300H1172M1112 318V331M1126 318V331M1152 318V331M1166 318V331" />
      <path className="nofill" d="M1138 222V112" />
      <path d="M1131 112h14" />
      <path className="nofill" d="M1138 96c-10-9 10-15 0-26s10-15 0-25" />
    </g>

    <g className="ly ly-proces">
      <path d="M66 331V152L178 118 290 152V331z" />
      <path className="tint" d="M67.500 226H288.500V329.500H67.500z" />
      <path className="nofill" d="M66 152H290M66 226H290" />
      <circle cx="402" cy="302" r="23" />
      <path d="M390 286 425 302 390 318z" />
      <path d="M390 323 384 331H420L414 323" />
      <path d="M726 331V108a22 22 0 0 1 44 0V331z" />
      <path className="nofill" d="M726 134H756M740 160H770M726 186H756M740 212H770M726 238H756M740 264H770M726 290H770" />
      <rect height="28" rx="14" width="66" x="790" y="236" />
      <path d="M803 264V331M843 264V331" />
    </g>

    <g className="ly ly-conducte">
      <path className="nofill pipe" d="M290 302H379M402 279V204H930V252" />
      <path className="nofill pipe" d="M748 86V66H823V236" />
      <path d="M464 331V204M560 331V204M700 331V204M464 226H560M464 226L560 204M560 226H700M560 226L700 204" />
      <Valve x={350} y={302} />
      <Valve up x={402} y={246} />
      <Valve x={630} y={204} />
      <Valve up x={930} y={228} />
      <path d="M302 292V312M912 194V214M720 194V214" />
    </g>

    <g className="ly ly-electric">
      <circle cx="503" cy="300" r="13" />
      <circle cx="521" cy="300" r="13" />
      <path className="nofill" d="M490 300H478M534 300H552" />
      <path className="nofill" d="M512 331V364H452V302M512 364H1010V152M630 364V331" />
      <rect height="28" rx="3" width="26" x="426" y="288" />
      <text x="439" y="307">M</text>
      <path d="M496 270V244M512 270V238M528 270V244M490 244H502M506 238H518M522 244H534" />
      <path d="M994 160H1026L1020 168H1000z" />
      <path className="solid" d="m566 288-9 15h7l-4 12 11-16h-7l5-11z" />
    </g>

    <g className="ly ly-automatizare">
      <path className="tint" d="M222 134 196 226H248z" />
      <path d="M212 118h20v16h-20z" />
      <path className="signal" d="M222 118V97M222 63V36H629V262M790 88V36H629M664 116V36" />
      <Tag x={222} y={80}>
        LT
      </Tag>
      <Tag x={664} y={133}>
        FT
      </Tag>
      <Tag x={790} y={105}>
        PT
      </Tag>
      <path className="signal" d="M664 150V204M773 105H770" />
      <rect height="34" rx="2" width="50" x="604" y="276" />
      <path className="nofill" d="M610 300l9-10 8 6 9-13 12 9M629 310V320M616 320H642" />
    </g>

    <g className="ly ly-psi">
      <path className="nofill pipe" d="M46 378V166H66M46 378H1092V186H882" />
      <path d="M58 158h14v16H58z" />
      <path className="nofill" d="M72 170c10 4 14 14 14 34M72 174c4 8 6 16 6 30" />
      <path className="nofill" d="M900 186v7M940 186v7M980 186v7M1020 186v7" />
      <path className="spray" d="M900 197l-9 22M900 197v24M900 197l9 22M1020 197l-9 22M1020 197v24M1020 197l9 22M980 197l-9 22M980 197v24M980 197l9 22" />
      <path className="nofill" d="M356 378V345" />
      <path d="M348 345V324a8 8 0 0 1 16 0V345zM343 345H369M364 330h7" />
      <path className="nofill" d="M700 378V345" />
      <path d="M692 345V324a8 8 0 0 1 16 0V345zM687 345H713M708 330h7" />
    </g>
  </svg>
)
