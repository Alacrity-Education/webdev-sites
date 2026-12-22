import React from 'react'
import { C, Door, Gable, Posts, Rail, Roof, Spruce, Wall, Window } from './parts'

/** Our own drawings of the kinds of things the company builds. They show a kind, not a model. Ground is at y = 190. */
const G = 190
const DRAWINGS: Record<string, React.ReactNode> = {
  'house-s': (
    <>
      <Spruce h={104} x={62} y={G} />
      <Spruce h={78} x={268} y={G} />
      <Wall h={62} w={112} x={104} y={128} />
      <Gable rise={46} w={112} x={104} y={128} />
      <Door glass h={46} w={24} x={122} y={144} />
      <Window h={24} shutters w={24} x={174} y={144} />
    </>
  ),
  'house-m': (
    <>
      <Spruce h={112} x={36} y={G} />
      <Wall h={62} w={138} x={64} y={128} />
      <path d={`M202 128h64v62h-64z`} fill={C.night} />
      <Rail gap={7} h={18} w={62} x={204} y={168} />
      <Posts h={62} xs={[262]} y={128} />
      <Roof h={48} w={232} x={52} y={82} />
      <Window h={24} shutters w={26} x={88} y={144} />
      <Window h={24} shutters w={26} x={146} y={144} />
    </>
  ),
  'house-l': (
    <>
      <Spruce h={120} x={286} y={G} />
      <Wall ends="right" h={60} w={96} x={168} y={130} />
      <Roof h={46} w={116} x={160} y={86} />
      <Window h={24} shutters w={26} x={206} y={146} />
      <Wall h={60} w={124} x={48} y={130} />
      <Gable rise={74} w={124} x={48} y={130} />
      <Window h={24} w={28} x={96} y={92} />
      <Door glass h={46} w={24} x={66} y={144} />
      <Window h={24} shutters w={26} x={122} y={146} />
    </>
  ),
  'house-xl': (
    <>
      <Wall ends="right" h={104} w={100} x={176} y={86} />
      <Roof h={42} w={122} x={168} y={46} />
      <Window h={22} shutters w={24} x={216} y={102} />
      <Window h={24} shutters w={24} x={216} y={148} />
      <Wall h={104} w={144} x={40} y={86} />
      <Gable rise={58} w={144} x={40} y={86} />
      <Window h={20} w={24} x={100} y={56} />
      <Door glass h={34} w={22} x={76} y={92} />
      <Window h={22} w={28} x={118} y={96} />
      <path d="M50 126h124v5h-124z" fill={C.dark} />
      <Rail gap={8} h={15} w={120} x={52} y={111} />
      <Door glass h={44} w={26} x={64} y={146} />
      <Window h={24} shutters w={28} x={120} y={148} />
    </>
  ),
  garden: (
    <>
      <Wall h={64} w={104} x={76} y={126} />
      <path d="M180 126h58v64h-58z" fill={C.night} />
      <Rail gap={7} h={18} w={56} x={182} y={168} />
      <Posts h={64} xs={[234]} y={126} />
      <Roof h={34} w={188} x={64} y={94} />
      <Window h={24} shutters w={26} x={94} y={142} />
      <Door glass h={48} w={24} x={146} y={142} />
    </>
  ),
  garage: (
    <>
      <Wall h={68} w={168} x={76} y={122} />
      <Gable rise={48} w={168} x={76} y={122} />
      <path d="M116 138h88v52h-88z" fill={C.dark} stroke={C.roof} strokeWidth="4" />
      <path d="M160 138v52M116 155.500h88M116 173h88" stroke={C.roof} strokeWidth="2" />
      <Window h={16} w={22} x={149} y={92} />
    </>
  ),
  carport: (
    <>
      <path d="M70 114h180v10h-180z" fill={C.joint} />
      <Posts h={72} t={9} xs={[78, 156, 233]} y={118} />
      <path d="M87 140l18-18M156 140l-18-18M165 140l18-18M233 140l-18-18" stroke={C.dark} strokeWidth="6" />
      <Roof h={32} w={204} x={58} y={84} />
      <path d="M94 176c0-9 4-10 12-11l12-13c2-2 4-3 8-3h34c4 0 6 1 9 4l14 13c14 1 20 4 20 13v5H94z" fill={C.tree} />
      <circle cx="118" cy="182" fill={C.roof} r="8" />
      <circle cx="180" cy="182" fill={C.roof} r="8" />
    </>
  ),
  gazebo: (
    <>
      <path d="M92 118h136v72h-136z" fill={C.hill} />
      <Rail gap={9} h={22} w={128} x={96} y={164} />
      <Posts h={74} t={8} xs={[90, 134, 178, 222]} y={116} />
      <path d="M160 44l88 74h-176z" fill={C.roof} />
      <path d="M160 44l-30 74M160 44l30 74" stroke={C.roofLine} strokeWidth="2" />
      <path d="M156 32h8v16h-8z" fill={C.dark} />
    </>
  ),
  pavilion: (
    <>
      <Posts h={72} t={8} xs={[44, 100, 156, 212, 268]} y={118} />
      <path d="M52 138l18-18M100 138l-18-18M108 138l18-18M156 138l-18-18M164 138l18-18M212 138l-18-18M220 138l18-18M268 138l-18-18" stroke={C.dark} strokeWidth="5" />
      <path d="M36 112h248v8h-248z" fill={C.joint} />
      <Roof h={48} w={272} x={24} y={66} />
    </>
  ),
  pergola: (
    <>
      <Posts h={92} t={9} xs={[72, 239]} y={98} />
      <path d="M81 124l24-24M239 124l-24-24" stroke={C.dark} strokeWidth="6" />
      <path d="M46 90h228v11h-228z" fill={C.joint} />
      <path d={Array.from({ length: 11 }, (_, i) => `M${57 + i * 20} 74h7v17h-7z`).join('')} fill={C.dark} />
      <path d="M124 162h72v7h-72zM131 169h6v21h-6zM183 169h6v21h-6z" fill={C.log} />
    </>
  ),
  terrace: (
    <>
      <path d="M36 78h70v112h-70z" fill={C.hill} />
      <Door glass h={64} w={34} x={56} y={118} />
      <path d="M106 178h172v12h-172z" fill={C.dark} />
      <path d="M106 178h172" stroke={C.log} strokeWidth="5" />
      <Posts h={88} t={8} xs={[262]} y={92} />
      <Posts h={76} t={8} xs={[184]} y={102} />
      <Rail gap={9} h={26} w={72} x={190} y={148} />
      <path d="M100 72l184 18v10l-184-18z" fill={C.roof} />
    </>
  ),
  furniture: (
    <>
      <path d="M82 118h156v10h-156z" fill={C.log} />
      <path d="M82 128h156v4h-156z" fill={C.joint} />
      <path d="M112 132h11l-16 58h-11zM208 132h-11l16 58h11z" fill={C.dark} />
      <path d="M54 152h62v8h-62zM204 152h62v8h-62z" fill={C.log} />
      <path d="M60 160h8v30h-8zM252 160h8v30h-8z" fill={C.dark} />
      <path d="M104 160h112v7h-112z" fill={C.dark} />
      <path d="M46 104h8v86h-8zM266 104h8v86h-8z" fill={C.joint} />
    </>
  ),
  tub: (
    <>
      <path d="M222 60h10v72h-10z" fill={C.night} />
      <path d="M216 52h22v8h-22z" fill={C.roof} />
      <path d="M88 116h144l-6 74h-132z" fill={C.log} />
      <path d="M106 116l3 74M124 116l2 74M142 116l1 74M160 116v74M178 116l-1 74M196 116l-2 74M214 116l-3 74" stroke={C.joint} strokeWidth="1.6" />
      <path d="M89 132h142M93 174h134" stroke={C.roof} strokeWidth="4" />
      <path d="M82 108h156v9h-156z" fill={C.dark} />
      <path d="M58 190l22-74M78 190l22-74M64 170h20M70 151h20M75 134h20" stroke={C.dark} strokeWidth="5" />
      <path d="M128 98c-8-10 8-14 0-26M158 98c-8-10 8-14 0-26M188 98c-8-10 8-14 0-26" fill="none" stroke={C.tree} strokeWidth="4" />
    </>
  ),
  sauna: (
    <>
      <path d="M212 44h12v52h-12z" fill={C.night} />
      <Wall h={66} w={136} x={92} y={124} />
      <Gable rise={48} w={136} x={92} y={124} />
      <Door glass h={50} w={28} x={112} y={140} />
      <Window h={20} w={34} x={170} y={144} />
      <path d="M212 34c-8-9 8-12 0-22M224 34c-8-9 8-12 0-22" fill="none" stroke={C.tree} strokeWidth="4" />
    </>
  ),
  attic: (
    <>
      <path d="M58 150h204v40h-204z" fill={C.hill} />
      <path d="M58 150L160 62L262 150z" fill={C.log} />
      <path d="M84 128h152M107 108h106M130 88h60" stroke={C.joint} strokeWidth="1.6" />
      <path d="M58 146h204v8h-204z" fill={C.dark} />
      <path d="M104 150v-40M216 150v-40M104 112h112" stroke={C.dark} strokeWidth="6" />
      <Window h={28} w={34} x={143} y={116} />
      <path d="M36 164L160 57L284 164" fill="none" stroke={C.roof} strokeWidth="11" />
    </>
  ),
  play: (
    <>
      <Posts h={86} t={7} xs={[84, 137]} y={104} />
      <path d="M80 138h68v7h-68z" fill={C.joint} />
      <Rail gap={8} h={16} w={52} x={88} y={120} />
      <path d="M114 58l42 48h-84z" fill={C.roof} />
      <path d="M146 140l54 50h-14l-46-44z" fill={C.log} />
      <path d="M144 106h112v7h-112z" fill={C.dark} />
      <path d="M252 108l14 82M252 108l-12 82" stroke={C.dark} strokeWidth="6" />
      <path d="M190 113v52M212 113v52" stroke={C.roof} strokeWidth="2" />
      <path d="M185 165h32v5h-32z" fill={C.log} />
      <path d="M70 190l14-52M70 176h12M74 160h12" stroke={C.dark} strokeWidth="4" />
    </>
  ),
  /** The crossed corner of a log wall, close up. */
  notch: (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <React.Fragment key={i}>
          <path d={`M${i % 2 ? 122 : 62} ${30 + i * 32}h${i % 2 ? 156 : 216}v30h${i % 2 ? -156 : -216}z`} fill={C.log} />
          <path d={`M${i % 2 ? 122 : 62} ${40 + i * 32}h${i % 2 ? 156 : 216}M${i % 2 ? 122 : 62} ${51 + i * 32}h${i % 2 ? 156 : 216}`} stroke={C.joint} strokeWidth="1.4" />
          {i % 2 === 1 && (
            <>
              <path d={`M92 ${30 + i * 32 - 14}h30v58h-30z`} fill={C.dark} />
              <path d={`M100 ${30 + i * 32 - 6}h14v42h-14z`} fill="none" stroke={C.joint} strokeWidth="1.600" />
            </>
          )}
        </React.Fragment>
      ))}
    </>
  ),
}

/** One drawing kept out of sight, for the many places on a page that may need it: see DrawingUse. */
export const DrawingSprite: React.FC<{ name: string }> = ({ name }) => (
  <svg aria-hidden="true" className="sprite">
    <symbol id={`art-${name}`} viewBox="0 20 320 182">
      <path d="M12 190h296v5h-296z" fill={C.tree} />
      {DRAWINGS[name]}
    </symbol>
  </svg>
)
export const DrawingUse: React.FC<{ name: string }> = ({ name }) => (
  <svg aria-hidden="true" className="drawing" viewBox="0 20 320 182">
    <use height="182" href={`#art-${name}`} width="320" x="0" y="20" />
  </svg>
)

export const Drawing: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const art = DRAWINGS[name]
  if (!art) throw new Error(`src/drawings: no drawing "${name}"`)
  return (
    <svg aria-hidden="true" className={`drawing ${className ?? ''}`} viewBox="0 20 320 182">
      {name !== 'notch' && <path d="M12 190h296v5h-296z" fill={C.tree} />}
      {art}
    </svg>
  )
}
