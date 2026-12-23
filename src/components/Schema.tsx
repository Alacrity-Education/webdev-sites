import React from 'react'

/**
 * The first screen's drawing: a simplified heating system. Red pipes carry hot water, blue ones bring it back,
 * the two colours of the logo. Every labelled part is a link to its group of products.
 * Two layouts of the same system: wide for the desktop, tall for phones and tablets (globals.css shows one).
 */
type PartProps = { to: string; label: string; x: number; y: number; end?: boolean; mid?: boolean; children: React.ReactNode }

const Part: React.FC<PartProps> = ({ to, label, x, y, end, mid, children }) => (
  <a className="part" href={`/produse#${to}`}>
    {children}
    <text textAnchor={end ? 'end' : mid ? 'middle' : 'start'} x={x} y={y}>
      {label}
    </text>
  </a>
)
const Hot: React.FC<{ d: string }> = ({ d }) => <path className="hot" d={d} />
const Cold: React.FC<{ d: string }> = ({ d }) => <path className="cold" d={d} />

const Boiler: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <>
    <rect className="body" height={h} rx="8" width={w} x={x} y={y} />
    <path className="thin" d={`M${x} ${y + h * 0.68}h${w}`} />
    <path className="flame" d={`M${x + w / 2} ${y + h * 0.18}c${w * 0.05} ${h * 0.12} ${w * 0.17} ${h * 0.15} ${w * 0.17} ${h * 0.26}a${w * 0.17} ${w * 0.17} 0 0 1-${w * 0.34} 0c0-${h * 0.06} ${w * 0.04}-${h * 0.08} ${w * 0.07}-${h * 0.12}c${w * 0.02} ${h * 0.04} ${w * 0.04} ${h * 0.05} ${w * 0.05} ${h * 0.05}c${w * 0.02}-${h * 0.07} 0-${h * 0.12} ${w * 0.05}-${h * 0.19}z`} />
    <circle className="thin" cx={x + w * 0.28} cy={y + h * 0.84} r="7" />
    <path className="thin" d={`M${x + w * 0.5} ${y + h * 0.84}h${w * 0.28}`} />
  </>
)
const Pump: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <>
    <circle className="body" cx={x} cy={y} r="19" />
    <path className="solid" d={`M${x - 8} ${y - 11}l20 11-20 11z`} />
  </>
)
/** Three triangles that meet in the middle: left/right/down, or up/down/left when `side`. */
const Valve: React.FC<{ x: number; y: number; side?: boolean }> = ({ x, y, side }) => (
  <g transform={`translate(${x} ${y})${side ? ' rotate(90)' : ''}`}>
    <path className="body" d="M0 0l-21-12v24zM0 0l21-12v24zM0 0l-12 21h24z" />
  </g>
)
const Safety: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="body" d="M0 0l-9-17h18zM0-17l17-9v18z" />
    <path className="thin" d="M0-17v-15M-7-24l14-4M-7-30l14-4" />
  </g>
)
const Vessel: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <>
    <ellipse className="body" cx={x} cy={y} rx="27" ry="24" />
    <path className="thin" d={`M${x - 27} ${y}q13.5-8 27 0t27 0`} />
  </>
)
const Radiator: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const n = Math.round(w / 20)
  return (
    <>
      <rect className="body" height={h} rx="6" width={w} x={x} y={y} />
      <path className="thin" d={Array.from({ length: n - 1 }, (_, i) => `M${x + ((i + 1) * w) / n} ${y + 10}v${h - 20}`).join('')} />
    </>
  )
}
const Tank: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <rect className="body" height={h} rx="24" width={w} x={x} y={y} />
)
const Collector: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g transform={`translate(${x} ${y}) skewX(-14)`}>
    <rect className="glass" height={h} rx="4" width={w} />
    <path className="thin" d={[1, 2, 3, 4].map((i) => `M${(i * w) / 5} 0v${h}`).join('')} />
  </g>
)

const LABEL = 'Schema simplificată a unei instalații termice, cu trimiteri la produse'

const Wide = () => (
  <svg aria-label={LABEL} className="schema schema-wide" role="group" viewBox="0 0 1200 420">
    {/* From the boiler to the valve, then down to the radiators or on to the storage tank. */}
    <Hot d="M105 160V82H850V172H900" />
    <Hot d="M500 82V190H720V222M540 190V222" />
    <Cold d="M900 232H850V385H105V320M640 322V385M820 322V385M262 385V345" />
    <Hot d="M1072 140H1018V270H990" />
    <Cold d="M990 312H1110V232" />
    <Part label="Centrală termică" to="centrale" x={184} y={250}>
      <Boiler h={180} w={130} x={40} y={150} />
    </Part>
    <Part label="Supapă de siguranță" to="componente" x={132} y={44}>
      <Safety x={105} y={78} />
    </Part>
    <Part label="Pompă" mid to="boilere" x={376} y={44}>
      <Pump x={376} y={82} />
    </Part>
    <Part label="Vană cu trei căi" mid to="componente" x={500} y={44}>
      <Valve x={500} y={82} />
    </Part>
    <Part label="Vas de expansiune" to="componente" x={300} y={330}>
      <Vessel x={262} y={323} />
    </Part>
    <Part label="Radiatoare" mid to="radiatoare" x={680} y={168}>
      <Radiator h={104} w={140} x={520} y={220} />
      <Radiator h={104} w={140} x={700} y={220} />
    </Part>
    <Part label="Boiler" mid to="boilere" x={945} y={116}>
      <Tank h={210} w={90} x={900} y={132} />
    </Part>
    <Part label="Panou solar" mid to="solare" x={1116} y={82}>
      <Collector h={130} w={120} x={1074} y={104} />
    </Part>
    <Hot d="M900 172H968" />
    <path className="mix" d="M968 172Q980 172 980 180T968 188H925Q913 188 913 196T925 204H968" />
    <Cold d="M968 204Q980 204 980 218T968 232H900" />
    <Hot d="M990 270H925" />
    <Cold d="M990 312H925Q912 312 912 302V280Q912 270 925 270" />
  </svg>
)

const Tall = () => (
  <svg aria-label={LABEL} className="schema schema-tall" role="group" viewBox="0 0 360 580">
    <Hot d="M65 90V62H330V350H285" />
    <Hot d="M330 172H285V192" />
    <Cold d="M195 256V286H90V212M205 392H160V286M90 286H48V312" />
    <Hot d="M100 440H205" />
    <Cold d="M205 478H106" />
    <Part label="Centrală termică" to="centrale" x={122} y={132}>
      <Boiler h={134} w={90} x={20} y={80} />
    </Part>
    <Part label="Supapă de siguranță" to="componente" x={88} y={24}>
      <Safety x={65} y={58} />
    </Part>
    <Part label="Pompă" mid to="boilere" x={225} y={100}>
      <Pump x={225} y={62} />
    </Part>
    <Part end label="Vană cu trei căi" to="componente" x={302} y={156}>
      <Valve side x={330} y={172} />
    </Part>
    <Part label="Radiatoare" to="radiatoare" x={210} y={277}>
      <Radiator h={66} w={120} x={180} y={192} />
    </Part>
    <Part label="Vas de expansiune" to="componente" x={16} y={378}>
      <Vessel x={48} y={334} />
    </Part>
    <Part label="Boiler" to="boilere" x={296} y={442}>
      <Tank h={190} w={80} x={205} y={320} />
    </Part>
    <Part label="Panou solar" to="solare" x={16} y={540}>
      <Collector h={100} w={90} x={40} y={418} />
    </Part>
    <Hot d="M285 350H232" />
    <Cold d="M205 392H262Q274 392 274 382T262 371H232Q220 371 220 361T232 350" />
    <Hot d="M205 440H262" />
    <Cold d="M205 478H262Q274 478 274 468V450Q274 440 262 440" />
  </svg>
)

export const Schema: React.FC = () => (
  <div className="schema-ground">
    <div className="wrap">
      <Wide />
      <Tall />
      <p className="schema-note">Schemă simplificată. Apăsați pe un echipament ca să vedeți produsele.</p>
    </div>
  </div>
)
