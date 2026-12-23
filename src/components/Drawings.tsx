import React from 'react'

/** The site's own flat drawings, in the blues of the logo. All decorative. */
const SKY = '#29abe2'
const BLUE = '#1c75bc'
const DEEP = '#0c4a7c'
const ICE = '#a9d8f0'
const STEEL = '#c3d0d9'
const WHITE = '#fff'

const line = (stroke: string, strokeWidth: number) => ({ fill: 'none', stroke, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })

/** First screen: the operating lamp hangs from the top edge and lights the table. The pole and the floor run on past the frame;
 *  on phones the drawing has its own ceiling. */
export const Theatre: React.FC = () => (
  <svg aria-hidden="true" className="theatre" viewBox="0 0 680 580">
    <rect className="floor" height="600" width="6000" x="-3000" y="532" />
    <rect className="ceiling" height="14" width="6000" x="-3000" y="-46" />
    {/* light */}
    <path d="M214 196H456L528 400H176z" fill={WHITE} opacity=".85" />
    {/* patient monitor */}
    <path d="M78 330V508" {...line(DEEP, 9)} />
    <path d="M36 520h84" {...line(DEEP, 9)} />
    <circle cx="40" cy="525" fill={DEEP} r="7" />
    <circle cx="116" cy="525" fill={DEEP} r="7" />
    <rect fill={DEEP} height="104" rx="9" width="146" x="4" y="232" />
    <rect fill="#08365c" height="82" rx="4" width="124" x="15" y="243" />
    <path className="trace" d="M20 278h26l6-9 7 9h8l6-24 9 42 7-18h14l6-7 6 7h19" pathLength="1" {...line(SKY, 3.5)} />
    <path d="M22 308h48M82 308h20M112 308h20" {...line(ICE, 4)} />
    {/* infusion stand */}
    <path d="M622 150V514" {...line(BLUE, 8)} />
    <path d="M590 160q0-12 12-12h40q12 0 12 12" {...line(BLUE, 6)} />
    <path d="M572 522q50-22 100 0" {...line(BLUE, 8)} />
    <circle cx="573" cy="525" fill={DEEP} r="7" />
    <circle cx="671" cy="525" fill={DEEP} r="7" />
    <path d="M574 164h32v58q0 12-10 12h-12q-10 0-10-12z" fill={WHITE} />
    <path d="M574 192h32v30q0 12-10 12h-12q-10 0-10-12z" fill={SKY} />
    <path d="M590 234v44" {...line(SKY, 3)} />
    <rect fill={DEEP} height="66" rx="8" width="72" x="582" y="278" />
    <rect fill={ICE} height="22" rx="3" width="40" x="591" y="288" />
    <circle cx="600" cy="326" fill={SKY} r="5" />
    <circle cx="618" cy="326" fill={WHITE} r="5" />
    {/* table */}
    <path d="M250 532q0-22 22-22h126q22 0 22 22z" fill={DEEP} />
    <rect fill={BLUE} height="62" width="58" x="306" y="450" />
    <rect fill={DEEP} height="34" rx="4" width="92" x="289" y="426" />
    <rect fill={STEEL} height="14" rx="4" width="330" x="196" y="414" />
    <rect fill={BLUE} height="24" rx="8" width="146" x="196" y="391" />
    <rect fill={SKY} height="24" rx="8" width="182" x="346" y="391" />
    <g transform="rotate(16 192 414)">
      <rect fill={STEEL} height="14" rx="4" width="92" x="100" y="414" />
      <rect fill={SKY} height="24" rx="8" width="92" x="98" y="391" />
      <rect fill={WHITE} height="14" rx="7" stroke={ICE} strokeWidth="3" width="62" x="106" y="377" />
    </g>
    {/* lamp */}
    <path className="pole" d="M335 -900V34" {...line(BLUE, 16)} />
    <path className="pole-short" d="M335 -38V34" {...line(BLUE, 16)} />
    <path d="M335 40H470q14 0 14 14V86q0 14-14 14H352q-17 0-17 17v14" {...line(DEEP, 13)} />
    <circle cx="335" cy="40" fill={DEEP} r="17" />
    <path d="M196 196q8-74 139-74t139 74z" fill={BLUE} />
    <path d="M196 196q8-74 139-74-104 6-112 74z" fill={SKY} />
    <ellipse cx="335" cy="196" fill={DEEP} rx="139" ry="21" />
    <ellipse cx="335" cy="198" fill={WHITE} rx="124" ry="15" />
    <g fill={ICE}>
      <ellipse cx="249" cy="198" rx="19" ry="6" />
      <ellipse cx="292" cy="203" rx="17" ry="5" />
      <ellipse cx="292" cy="193" rx="17" ry="5" />
      <ellipse cx="378" cy="203" rx="17" ry="5" />
      <ellipse cx="378" cy="193" rx="17" ry="5" />
      <ellipse cx="421" cy="198" rx="19" ry="6" />
    </g>
    <path d="M335 200v24" {...line(DEEP, 13)} />
  </svg>
)

const Floor = () => <path d="M20 134H220" {...line(ICE, 4)} />
const Wheels: React.FC<{ at: number[] }> = ({ at }) => at.map((x) => <circle cx={x} cy="127" fill={DEEP} key={x} r="6" />)

const GROUPS: Record<string, React.ReactNode> = {
  'chirurgie-ati': (
    <>
      <path d="M92 46h62l34 48H58z" fill={WHITE} />
      <path d="M123 0v20" {...line(DEEP, 6)} />
      <path d="M80 46q4-28 43-28t43 28z" fill={BLUE} />
      <path d="M80 46q4-28 43-28-30 4-32 28z" fill={SKY} />
      <rect fill={DEEP} height="6" rx="3" width="92" x="77" y="44" />
      <path d="M46 88h148" {...line(SKY, 12)} />
      <path d="M50 99h140" {...line(STEEL, 5)} />
      <rect fill={BLUE} height="24" width="22" x="112" y="102" />
      <path d="M92 134q0-10 10-10h42q10 0 10 10z" fill={DEEP} />
    </>
  ),
  'explorari-functionale': (
    <>
      <path d="M120 96v30" {...line(DEEP, 7)} />
      <path d="M88 134q2-10 14-10h36q12 0 14 10z" fill={DEEP} />
      <rect fill={BLUE} height="86" rx="8" width="136" x="52" y="14" />
      <rect fill={DEEP} height="68" rx="4" width="118" x="61" y="23" />
      <path d="M66 54h20l5-7 6 7h6l6-20 8 36 6-16h12l5-6 5 6h27" {...line(ICE, 3.5)} />
      <path d="M68 80h36M116 80h16M144 80h16" {...line(SKY, 4)} />
    </>
  ),
  'mobilier-medical': (
    <>
      <path d="M62 100l34 22M96 100l-34 22M152 100l34 22M186 100l-34 22" {...line(DEEP, 5)} />
      <Wheels at={[62, 96, 152, 186]} />
      <path d="M44 98h156" {...line(STEEL, 7)} />
      <path d="M94 85h102" {...line(SKY, 15)} />
      <path d="M90 85L48 44" {...line(BLUE, 15)} />
      <path d="M69 47L53 32" {...line(WHITE, 11)} />
      <path d="M200 98V64" {...line(DEEP, 5)} />
    </>
  ),
  dezinfectie: (
    <>
      <rect fill={BLUE} height="70" rx="9" width="58" x="60" y="14" />
      <rect fill={WHITE} height="34" rx="5" width="18" x="80" y="26" />
      <rect fill={SKY} height="20" rx="4" width="18" x="80" y="40" />
      <path d="M68 90h42" {...line(DEEP, 9)} />
      <path d="M89 100q9 12 9 18a9 9 0 0 1-18 0q0-6 9-18z" fill={SKY} />
      <path d="M160 62V46h-20" {...line(DEEP, 6)} />
      <rect fill={DEEP} height="12" rx="3" width="26" x="147" y="58" />
      <path d="M138 134V88q0-16 16-16h12q16 0 16 16v46z" fill={WHITE} />
      <path d="M138 134V96h44v38z" fill={SKY} />
      <rect fill={WHITE} height="16" rx="2" width="28" x="146" y="106" />
    </>
  ),
  spalatorii: (
    <>
      <rect fill={WHITE} height="116" rx="7" width="100" x="38" y="18" />
      <path d="M38 40V25q0-7 7-7h86q7 0 7 7v15z" fill={BLUE} />
      <circle cx="54" cy="29" fill={WHITE} r="4.5" />
      <path d="M100 29h24" {...line(ICE, 5)} />
      <circle cx="88" cy="86" fill={DEEP} r="35" />
      <circle cx="88" cy="86" fill={ICE} r="25" />
      <path d="M63.500 90q12-9 24 0t24.500 0a25 25 0 0 1-48.500 0z" fill={SKY} />
      <path d="M182 82V58q0-10-10-10h-34" {...line(DEEP, 4)} />
      <rect fill={DEEP} height="11" rx="3" width="20" x="172" y="76" />
      <path d="M160 134V96q0-10 10-10h32q10 0 10 10v38z" fill={BLUE} />
      <rect fill={WHITE} height="18" rx="2" width="32" x="170" y="104" />
    </>
  ),
  consumabile: (
    <>
      <g transform="rotate(-24 110 60)">
        <path d="M196 60h34" {...line(DEEP, 3)} />
        <path d="M180 53h12v14h-12z" fill={DEEP} />
        <rect fill={WHITE} height="32" rx="5" width="112" x="70" y="44" />
        <path d="M122 44h55q5 0 5 5v22q0 5-5 5h-55z" fill={SKY} />
        <path d="M118 44v32" {...line(DEEP, 7)} />
        <path d="M84 44v11M96 44v11M108 44v11" {...line(ICE, 3)} />
        <path d="M70 36v48" {...line(BLUE, 7)} />
        <path d="M66 60H36M36 48v24" {...line(BLUE, 7)} />
      </g>
      <path d="M160 134h58" {...line(WHITE, 9)} />
      <circle cx="162" cy="112" fill={WHITE} r="26" />
      <path d="M162 112a5 5 0 0 1 9 3a11 11 0 0 1-20 3a14 14 0 0 1 24-15" {...line(ICE, 4)} />
    </>
  ),
  prosectura: (
    <>
      <rect fill={STEEL} height="118" rx="5" width="148" x="46" y="14" />
      {[22, 58, 94].map((y) => (
        <React.Fragment key={y}>
          <rect fill={WHITE} height="30" rx="2" width="64" x="53" y={y} />
          <rect fill={WHITE} height="30" rx="2" width="64" x="123" y={y} />
          <path d={`M106 ${y + 10}v10M132 ${y + 10}v10`} {...line(BLUE, 5)} />
        </React.Fragment>
      ))}
    </>
  ),
}

export const GroupDrawing: React.FC<{ slug: string }> = ({ slug }) => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 240 140">
    <Floor />
    {GROUPS[slug]}
  </svg>
)
