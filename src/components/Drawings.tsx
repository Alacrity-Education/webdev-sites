import React from 'react'

/** The motif: a red valve wheel.. */
const C = 320
const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return `${Math.round(C + r * Math.cos(a))} ${Math.round(C + r * Math.sin(a))}`
}
/** Outer edge with 15 finger grips, then the inner edge. */
const RIM = `M${Array.from({ length: 180 }, (_, i) => at(262 + 9 * Math.cos((i * 2 * 15 * Math.PI) / 180), i * 2)).join('L')}ZM${at(204, 0)}A204 204 0 1 0 ${at(204, 180)}A204 204 0 1 0 ${at(204, 0)}Z`
const SPOKES = [0, 1, 2, 3, 4]
  .map((i) => i * 72 - 90)
  .map((d) => `M${at(50, d - 34)}Q${at(110, d - 2)} ${at(212, d + 1)}L${at(212, d + 17)}Q${at(120, d + 16)} ${at(50, d + 34)}Z`)
  .join('')
const NUT = `M${[0, 60, 120, 180, 240, 300].map((d) => at(34, d)).join('L')}Z`

const Wheel: React.FC = () => (
  <g className="d-turn">
    <path d={RIM} fillRule="evenodd" />
    <path d={SPOKES} />
    <circle cx={C} cy={C} r="66" />
  </g>
)

/** First screen: a closed valve on a pipe that runs past both ends of the picture. */
export const Valve: React.FC = () => (
  <svg aria-hidden="true" className="valve" viewBox="0 0 640 640">
    <g className="v-pipe">
      <path className="d-steel" d="M250-1400H390V2040H250Z" />
      <path className="d-light" d="M272-1400H296V2040H272Z" />
      <path className="d-shade" d="M362-1400H390V2040H362Z" />
      <path className="d-dark" d="M196 40H444V78H196ZM196 562H444V600H196Z" />
      <path className="d-steel" d="M196-6H444V34H196ZM196 606H444V646H196Z" />
      <path className="d-dark" d="M216-20H242V-6H216ZM398-20H424V-6H398ZM216 646H242V660H216ZM398 646H424V660H398Z" />
      <path className="d-dark" d="M236 70H404V130C404 190 452 220 452 320C452 420 404 450 404 510V570H236V510C236 450 188 420 188 320C188 220 236 190 236 130Z" />
    </g>
    <g className="d-deep" transform="translate(0 16)">
      <Wheel />
    </g>
    <g className="d-red">
      <Wheel />
    </g>
    <path className="d-deep" d={`M${C - 44} ${C}a44 44 0 1 0 88 0a44 44 0 1 0-88 0Z`} />
    <path className="d-steel" d={NUT} />
    <circle className="d-dark" cx={C} cy={C} r="13" />
  </svg>
)

const Boiler: React.FC = () => (
  <>
    <path className="d-steel" d="M176 0H224V44H176ZM112 214H128V260H112ZM156 214H172V260H156ZM228 214H244V260H228ZM272 214H288V260H272Z" />
    <path className="d-dark" d="M168 28H232V44H168ZM106 210H134V224H106ZM150 210H178V224H150ZM222 210H250V224H222ZM266 210H294V224H266Z" />
    <rect className="d-white" height="172" rx="10" width="216" x="92" y="42" />
    <path className="d-line" d="M94 160H306" />
    <rect className="d-dark" height="24" rx="3" width="64" x="168" y="176" />
    <circle className="d-red" cx="134" cy="188" r="13" />
    <circle className="d-steel" cx="266" cy="188" r="13" />
    <path className="d-line" d="M134 188V177M266 188V177" />
    <path className="d-red" d="M200 68C206 88 226 96 226 118A26 26 0 0 1 174 118C174 106 180 100 184 92C188 98 190 100 193 101C196 92 194 80 200 68Z" />
    <path className="d-white-fill" d="M200 108C204 116 211 120 211 128A11 11 0 0 1 189 128C189 120 197 116 200 108Z" />
  </>
)

const AirCon: React.FC = () => (
  <>
    <rect className="d-white" height="92" rx="12" width="296" x="52" y="48" />
    <path className="d-line" d="M54 104H346" />
    <path className="d-dark" d="M78 116H322V128H78Z" />
    <circle className="d-red" cx="318" cy="84" r="6" />
    <path className="d-dark" d="M264 80H300V88H264Z" />
    <path className="d-air" d="M116 162C116 186 98 192 98 220M172 162C172 192 160 202 160 236M228 162C228 192 240 202 240 236M284 162C284 186 302 192 302 220" />
  </>
)

const Tap: React.FC = () => (
  <>
    <path className="d-steel" d="M0 98H150V142H0Z" />
    <path className="d-light" d="M0 106H150V114H0Z" />
    <path className="d-dark" d="M58 86H78V154H58ZM130 84H230C282 84 300 112 300 164H252C252 144 246 138 226 138H130Z" />
    <path className="d-dark" d="M244 164H308V180H244ZM170 52H190V84H170Z" />
    <path className="d-red" d="M116 34H244A9 9 0 0 1 244 54H116A9 9 0 0 1 116 34ZM162 24H198V62H162Z" />
    <path className="d-shade" d="M276 198C284 214 292 222 292 234A16 16 0 0 1 260 234C260 222 268 214 276 198Z" />
  </>
)

const Gauge: React.FC = () => (
  <>
    <path className="d-steel" d="M0 212H400V248H0Z" />
    <path className="d-light" d="M0 218H400V225H0Z" />
    <path className="d-dark" d="M184 180H216V206H184ZM168 204H232V256H168Z" />
    <circle className="d-white" cx="200" cy="104" r="90" />
    <path className="d-line" d="M141 163L152 152M116 104H132M141 45L152 56M200 20V36M259 45L248 56M284 104H268M259 163L248 152" />
    <path className="d-red" d="M192 98L240 56L208 112Z" />
    <circle className="d-dark" cx="200" cy="104" r="12" />
  </>
)

const SMALL = { boiler: Boiler, aircon: AirCon, tap: Tap, gauge: Gauge }
export type DrawingName = keyof typeof SMALL

export const Drawing: React.FC<{ name: DrawingName }> = ({ name }) => {
  const Shape = SMALL[name]
  if (!Shape) throw new Error(`content/pages: unknown drawing "${name}"`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 400 260">
      <Shape />
    </svg>
  )
}
