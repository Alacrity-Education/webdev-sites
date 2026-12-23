import type { WashZone } from '@/lib/data'

/** Flat drawings of ours, in the site's own colours (see globals.css). Every vehicle faces left. */

const Wheel = ({ x, y, r = 20 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} className="d-ink" />
    <circle cx={x} cy={y} r={r * 0.48} className="d-white" />
    <circle cx={x} cy={y} r={r * 0.16} className="d-ink" />
  </g>
)

const CAR = 'M10 84V66Q10 54 24 51L74 43 104 17Q110 12 120 12H176Q186 12 192 18L218 44 240 48Q250 50 250 62V84Z'
const CAR_GLASS = 'M88 43 111 22Q113 20 118 20H143V43ZM151 20H174Q180 20 184 24L203 43H151Z'

/** 260 x 104, wheels included. */
export const Car = ({ body = 'd-amber' }: { body?: string }) => (
  <g>
    <path d={CAR} className={`${body} d-line`} />
    <path d={CAR_GLASS} className="d-glass" />
    <path d="M147 46V82M160 55H174" className="d-stroke" />
    <path d="M10 62H22V70H10ZM250 58H241V68H250Z" className="d-white d-line" />
    <Wheel x={58} y={84} />
    <Wheel x={202} y={84} />
  </g>
)

/** 290 x 140 */
export const Van = () => (
  <g>
    <path d="M8 118V84Q8 76 16 74L40 68 66 34Q74 24 88 24H268Q280 24 280 36V118Z" className="d-white d-line" />
    <path d="M52 68 73 40Q76 36 82 36H104V68Z" className="d-glass" />
    <path d="M114 36V116M126 78H140M8 100H280" className="d-stroke" />
    <path d="M8 84H20V94H8Z" className="d-amber d-line" />
    <Wheel x={60} y={118} r={22} />
    <Wheel x={226} y={118} r={22} />
  </g>
)

/** A tractor unit without its trailer, 262 x 158 */
export const Tractor = () => (
  <g>
    <path d="M108 104H256V120H108Z" className="d-ink" />
    <path d="M176 96H246V104H176Z" className="d-ink" />
    <path d="M122 28H134V104H122Z" className="d-white d-line" />
    <path d="M10 128V72L19 22Q21 12 31 12H102Q112 12 112 22V128Z" className="d-blue d-line" />
    <path d="M22 68 29 30Q30 27 34 27H72V68Z" className="d-glass" />
    <path d="M80 27V126M88 76H100M10 92H72" className="d-stroke" />
    <path d="M10 102H26V113H10Z" className="d-amber d-line" />
    <Wheel x={46} y={132} r={25} />
    <Wheel x={168} y={132} r={25} />
    <Wheel x={226} y={132} r={25} />
  </g>
)

const Pump = () => (
  <g>
    <path d="M64 34C86 34 86 52 84 76V104Q84 116 74 116" className="d-hose" />
    <path d="M0 168V14Q0 0 14 0H50Q64 0 64 14V168Z" className="d-white d-line" />
    <path d="M10 14H54V50H10Z" className="d-ink" />
    <path d="M17 24H47M17 34H36" className="d-stroke-white" />
    <path d="M2 74H62V108H2Z" className="d-amber" />
    <path d="M0 74H64M0 108H64" className="d-stroke" />
  </g>
)

/** First screen: the forecourt. The canopy runs past the right edge of the picture. */
export const Forecourt = () => (
  <svg viewBox="0 0 1000 460" className="forecourt" role="img" aria-label="Desen: o mașină la pompă și un autotractor sub copertina stației">
    <path d="M70 104H96V460H70ZM574 104H600V460H574ZM1170 104H1196V460H1170ZM1640 104H1666V460H1640Z" className="d-white d-line" />
    <path d="M10 30H3000V104H10Z" className="d-blue" />
    <path d="M10 104H3000V114H10Z" className="d-ink" />
    <text x="70" y="82" className="d-sign">MEDIA-TRANS</text>
    <path d="M492 446H574V460H492ZM1088 446H1170V460H1088Z" className="d-ink" />
    <g transform="translate(568 278) scale(-1 1)"><Pump /></g>
    <g transform="translate(1164 278) scale(-1 1)"><Pump /></g>
    <g transform="translate(100 304) scale(1.5)"><Car /></g>
    <g transform="translate(618 202) scale(1.640)"><Tractor /></g>
    <g transform="translate(1226 276) scale(1.314)"><Van /></g>
  </svg>
)

const DROPS = [[30, 22], [52, 8], [84, -4], [110, -8], [140, -14]]
const FOAM = [[34, 46, 9], [52, 40, 12], [74, 34, 10], [94, 16, 11], [114, 6, 13], [138, 2, 11], [160, 5, 13], [182, 8, 10], [200, 24, 11], [218, 36, 12], [238, 42, 9]]
const Seat = ({ x, cls }: { x: number; cls: string }) => <path d={`M${x} 74H${x + 30}Q${x + 36} 74 ${x + 37} 68L${x + 42} 34Q${x + 40} 28 ${x + 34} 30L${x + 27} 60H${x}Q${x - 6} 67 ${x} 74Z`} className={`${cls} d-line`} />

/** The same car every time; blue marks the part that is cleaned. */
export const CarZone = ({ zone }: { zone: WashZone }) => {
  const blue = zone === 'exterior' || zone === 'caroserie'
  const cut = zone === 'interior' || zone === 'tapiterie' // the doors are left out
  return (
    <svg viewBox="-6 -26 272 134" className="zone" aria-hidden="true">
      <path d={CAR} className={`${blue ? 'd-blue' : 'd-white'} d-line`} />
      {!cut && <path d={CAR_GLASS} className="d-glass" />}
      {!cut && <path d="M147 46V82M160 55H174" className="d-stroke" />}
      {zone === 'jet' && (
        <>
          <path d="M236-8 194 6M238-4 208 20M240 0 224 34" className="d-jet" />
          <path d="M232-10 242-20 264-24V-14L248-10 242 0Z" className="d-ink" />
          {DROPS.map(([x, y]) => <path key={x} d={`M${x} ${y}q6 9 0 13q-6-4 0-13z`} className="d-blue" />)}
          <path d="M14 47 74 36 101 11Q108 5 120 5H176Q188 5 196 13" className="d-jet" />
        </>
      )}
      {zone === 'exterior' && FOAM.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} className="d-white d-line-thin" />)}
      {zone === 'motor' && (
        <>
          <path d="M12 80V66Q12 56 24 53L78 44V80Z" className="d-blue" />
          <path d="M24 51 40-4 82 20 74 43" className="d-white d-line" />
          <path d="M34 48V38H42V30H64V38H72V44" className="d-blue d-line" />
        </>
      )}
      {cut && (
        <>
          <path d="M82 46 112 21Q114 19 118 19H176Q182 19 186 23L212 48 240 53V76H82Z" className="d-pale d-line" />
          <Seat x={106} cls={zone === 'interior' ? 'd-white' : 'd-blue'} />
          <Seat x={158} cls={zone === 'interior' ? 'd-white' : 'd-blue'} />
          {zone === 'interior' && (
            <>
              <path d="M82 48 96 46 102 54 92 76H82ZM82 74H240V82H82Z" className="d-blue d-line" />
              <path d="M99 55 110 50M106 41 114 59" className="d-stroke" />
            </>
          )}
        </>
      )}
      {zone === 'caroserie' && (
        <>
          <path d="M34 66 48 52M46 68 64 50M212 66 226 52M224 68 240 54" className="d-stroke-white" />
          <path d="M176 4H214V11H176ZM186-8H204V4H186ZM200-20 232-6 228 2 198-10Z" className="d-ink" />
          <path d="M108-12v14M101-5h14M130-20v10M125-15h10" className="d-jet" />
        </>
      )}
      <Wheel x={58} y={84} />
      <Wheel x={202} y={84} />
    </svg>
  )
}

/** Three vehicles on the road, for the fuel page. */
export const Convoy = () => (
  <svg viewBox="0 0 832 160" className="onroad" aria-hidden="true">
    <g transform="translate(0 56)"><Car /></g>
    <g transform="translate(272 20)"><Van /></g>
    <g transform="translate(566 3)"><Tractor /></g>
  </svg>
)

export const FoamCar = () => (
  <svg viewBox="-10 -26 280 130" className="onroad onroad-one" aria-hidden="true">
    <path d={CAR} className="d-blue d-line" />
    <path d={CAR_GLASS} className="d-glass" />
    <path d="M147 46V82M160 55H174" className="d-stroke" />
    {FOAM.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} className="d-white d-line-thin" />)}
    {[[14, 96, 8], [96, 97, 7], [110, 93, 11], [128, 97, 7], [158, 97, 7], [232, 95, 9], [246, 98, 6]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} className="d-white d-line-thin" />)}
    <Wheel x={58} y={84} />
    <Wheel x={202} y={84} />
  </svg>
)

const Oil = () => (
  <g>
    <path d="M14 100V40L30 24H46V12H66V24H72Q80 24 80 32V100Z" className="d-blue d-line" />
    <path d="M44 6H68V14H44Z" className="d-ink" />
    <path d="M56 36H68V60H56Z" className="d-white d-line" />
    <path d="M22 70H72V90H22Z" className="d-white d-line" />
  </g>
)
const Bag = () => (
  <g>
    <path d="M28 34V22Q28 4 47 4T66 22V34" className="d-stroke" />
    <path d="M8 32H86L80 100H14Z" className="d-amber d-line" />
    <path d="M28 34V44M66 34V44" className="d-stroke" />
  </g>
)
const Cup = () => (
  <g>
    <path d="M30 22Q24 14 30 6M46 22Q40 14 46 6" className="d-stroke" />
    <path d="M70 46H80Q92 46 92 58T80 72H68" className="d-hose" />
    <path d="M8 34H72V72Q72 90 54 90H26Q8 90 8 72Z" className="d-amber d-line" />
    <path d="M0 94H84V100H0Z" className="d-ink" />
  </g>
)

export const Goods = () => (
  <svg viewBox="0 0 340 104" className="onroad onroad-goods" aria-hidden="true">
    <Oil />
    <g transform="translate(120)"><Bag /></g>
    <g transform="translate(240)"><Cup /></g>
  </svg>
)

const Carpet = () => (
  <g>
    <path d="M40 44H118V78H40Z" className="d-blue d-line" />
    <path d="M58 44V78M100 44V78" className="d-stroke-white" />
    <path d="M118 50H126M118 58H126M118 66H126M118 74H126" className="d-stroke" />
    <circle cx="40" cy="72" r="28" className="d-white d-line" />
    <path d="M40 72m-18 0a18 18 0 1 1 18 18m-9-18a9 9 0 1 1 9 9" className="d-stroke-blue" />
  </g>
)
const Tyre = () => (
  <g>
    <circle cx="56" cy="50" r="50" className="d-ink" />
    <circle cx="56" cy="50" r="28" className="d-white" />
    <circle cx="56" cy="50" r="42" className="d-tread" />
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx="56" cy="34" r="4" className="d-blue" transform={`rotate(${a} 56 50)`} />)}
    <circle cx="56" cy="50" r="6" className="d-ink" />
  </g>
)

const ICONS = {
  oil: [94, <Oil key="i" />],
  bag: [94, <Bag key="i" />],
  cup: [94, <Cup key="i" />],
  carpet: [130, <Carpet key="i" />],
  tyre: [112, <Tyre key="i" />],
  tractor: [262, <Tractor key="i" />],
  car: [260, <Car key="i" />],
} as const
export type IconName = keyof typeof ICONS

export const Icon = ({ name }: { name: IconName }) => {
  const [width, shape] = ICONS[name]
  const height = name === 'tractor' ? 158 : 104
  return <svg viewBox={`-3 -3 ${width + 6} ${height + 3}`} className="icon" aria-hidden="true">{shape}</svg>
}
