import React from 'react'

/**
 * A plain handbag of our own and the pieces it is sewn from, all at one scale.
 * It copies no brand's model. Each piece is drawn from its own 0,0 and placed with a transform.
 */
const At: React.FC<{ x: number; y: number; r?: number; children: React.ReactNode }> = ({ x, y, r, children }) => (
  <g transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ''}`}>{children}</g>
)

/** 300 x 224 */
const Panel = () => (
  <>
    <path className="skin-back" d="M24 0H276Q286 0 287 10L299 194Q301 224 270 224H30Q-1 224 1 194L13 10Q14 0 24 0Z" />
    <path className="stitch" d="M24 12L13 194Q12 212 30 212H270Q288 212 287 194L276 12" />
  </>
)

/** 300 x 132 */
const Flap = () => (
  <>
    <path className="skin" d="M20 0H280Q290 0 291 10L299 92Q302 132 262 132H38Q-2 132 1 92L9 10Q10 0 20 0Z" />
    <path className="stitch" d="M20 12L13 92Q11 120 38 120H262Q289 120 287 92L280 12" />
  </>
)

/** 66 x 224 */
const Gusset = () => (
  <>
    <path className="skin-side" d="M14 0H52L66 190Q66 224 33 224Q0 224 0 190Z" />
    <path className="stitch" d="M23 12L11 190Q11 213 33 213Q55 213 55 190L43 12" />
  </>
)

/** 250 x 26, flat */
const Strap = () => (
  <>
    <rect className="skin" height="26" rx="13" width="250" />
    <rect className="stitch" height="12" rx="6" width="236" x="7" y="7" />
    <circle className="hole" cx="22" cy="13" r="3" />
    <circle className="hole" cx="228" cy="13" r="3" />
  </>
)

/** 40 x 96 */
const Tab = () => (
  <>
    <path className="skin-side" d="M0 0H40V76Q40 96 20 96Q0 96 0 76Z" />
    <path className="stitch" d="M8 4V76Q8 88 20 88Q32 88 32 76V4" />
  </>
)

/** 300 x 330: the bag, sewn. */
const Bag = () => (
  <>
    <path className="handle" d="M88 118V74Q88 14 150 14Q212 14 212 74V118" />
    <path className="stitch" d="M88 100V74Q88 14 150 14Q212 14 212 74V100" />
    <At x={0} y={106}>
      <Panel />
    </At>
    <At x={0} y={100}>
      <path className="fold" d="M1 100Q-2 140 38 140H262Q302 140 299 100Z" />
      <Flap />
    </At>
    {[88, 212].map((x) => (
      <g key={x}>
        <rect className="skin-side" height="34" rx="5" width="30" x={x - 15} y="102" />
        <rect className="metal" height="7" rx="3.5" width="36" x={x - 18} y="98" />
      </g>
    ))}
    <At x={130} y={176}>
      <Tab />
    </At>
    <circle className="metal" cx="150" cy="248" r="8" />
  </>
)

const VIEWS = {
  /** Wide screens: the pieces in a row, the finished bag last. */
  wide: (
    <svg aria-hidden="true" className="drawing only-wide" viewBox="0 0 1180 332">
      <At x={0} y={106}><Panel /></At>
      <At x={338} y={106}><Gusset /></At>
      <At x={442} y={106}><Flap /></At>
      <At x={442} y={278}><Strap /></At>
      <At x={780} y={106}><Tab /></At>
      <At x={880} y={0}><Bag /></At>
    </svg>
  ),
  /** Phones: the bag in front, one side piece beside it. */
  narrow: (
    <svg aria-hidden="true" className="drawing only-narrow" viewBox="0 0 420 332">
      <At x={0} y={106}><Gusset /></At>
      <At x={104} y={0}><Bag /></At>
    </svg>
  ),
  bag: (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 300 334">
      <Bag />
    </svg>
  ),
  pieces: (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 480 274">
      <At x={0} y={0}><Flap /></At>
      <At x={0} y={158}><Strap /></At>
      <At x={338} y={0}><Gusset /></At>
      <At x={440} y={0}><Tab /></At>
      <At x={0} y={214}><rect className="skin-side" height="60" rx="10" width="300" /><rect className="stitch" height="40" rx="5" width="280" x="10" y="10" /></At>
    </svg>
  ),
}

export type DrawingName = 'home' | 'bag' | 'pieces'

const ALT: Record<DrawingName, string> = {
  home: 'Disegno: i pezzi di una borsa e la borsa finita',
  bag: 'Disegno di una borsa a mano',
  pieces: 'Disegno dei pezzi di una borsa prima della cucitura',
}

export const Drawing: React.FC<{ name: DrawingName }> = ({ name }) => (
  <div aria-label={ALT[name]} className={`art art-${name}`} role="img">
    {name === 'home' ? (
      <>
        {VIEWS.wide}
        {VIEWS.narrow}
      </>
    ) : (
      VIEWS[name]
    )}
  </div>
)
