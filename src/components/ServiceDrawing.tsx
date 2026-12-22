import React from 'react'

/** Small section drawings, one per service: the same steel plate each time, worked on differently. */
const INK = '#211f20'
const RUST = '#b03d1b'
const STEEL = '#bdb6b4'

const DRAWINGS: Record<string, React.ReactNode> = {
  // A probe on the plate; the sound goes to the far side and back.
  ultrasunete: (
    <>
      <rect fill={STEEL} height="46" width="200" x="20" y="74" />
      <rect fill={INK} height="24" rx="3" width="48" x="84" y="50" />
      <path d="M108 50 V34 C108 18 124 18 140 18 H240" fill="none" stroke={INK} strokeWidth="4" />
      <path d="M98 76 V118 L118 118 V76" fill="none" stroke={RUST} strokeDasharray="5 5" strokeWidth="4" />
      <path d="M190 76 V118 M182 84 L190 76 L198 84 M182 110 L190 118 L198 110" fill="none" stroke={INK} strokeWidth="3" />
    </>
  ),
  // A source above the weld, the film below it.
  rx: (
    <>
      <path d="M120 24 L52 126 H188Z" fill={RUST} opacity=".18" />
      <path d="M20 74 H98 L114 108 H20Z M220 74 H142 L126 108 H220Z" fill={STEEL} />
      <path d="M96 74 C104 62 136 62 144 74 L127 108 H113Z" fill={RUST} />
      <circle cx="120" cy="22" fill={INK} r="10" />
      <rect fill={INK} height="7" width="152" x="44" y="122" />
    </>
  ),
  // Under the waterline: a magnetic yoke over a crack, the powder gathered along it.
  pulberi: (
    <>
      <path d="M0 22 C20 12 40 12 60 22 S100 32 120 22 S160 12 180 22 S220 32 240 22 V140 H0Z" fill="#dcd6d4" />
      <path d="M0 22 C20 12 40 12 60 22 S100 32 120 22 S160 12 180 22 S220 32 240 22" fill="none" stroke={INK} strokeWidth="3" />
      <rect fill={STEEL} height="30" width="200" x="20" y="100" />
      <path d="M70 100 V62 C70 50 78 44 90 44 H150 C162 44 170 50 170 62 V100 H148 V68 H92 V100Z" fill={INK} />
      <path d="M120 100 L117 108 L122 114 L119 122" fill="none" stroke={INK} strokeWidth="2.5" />
      <g fill={RUST}>
        <circle cx="120" cy="96" r="4" /><circle cx="112" cy="97" r="3" /><circle cx="128" cy="97" r="3" />
        <circle cx="117" cy="89" r="3" /><circle cx="124" cy="88" r="2.5" /><circle cx="105" cy="98" r="2" /><circle cx="135" cy="98" r="2" />
      </g>
    </>
  ),
  // A nozzle clears the rust; the plate behind the jet is bare.
  sablat: (
    <>
      <rect fill={STEEL} height="34" width="200" x="20" y="90" />
      <path d="M134 90 V84 L142 80 L150 85 L160 79 L170 84 L180 79 L190 85 L200 80 L210 84 L220 80 V90Z" fill={RUST} />
      <path d="M40 12 L58 2 L92 44 L80 52Z" fill={INK} />
      <g fill={INK}>
        <circle cx="94" cy="58" r="2.5" /><circle cx="102" cy="55" r="2.5" /><circle cx="101" cy="67" r="2.5" /><circle cx="110" cy="63" r="2.5" />
        <circle cx="108" cy="77" r="2.5" /><circle cx="117" cy="72" r="2.5" /><circle cx="126" cy="69" r="2.5" /><circle cx="116" cy="84" r="2.5" /><circle cx="126" cy="80" r="2.5" />
      </g>
    </>
  ),
  // A roller lays the coat.
  vopsitorie: (
    <>
      <rect fill={STEEL} height="34" width="200" x="20" y="90" />
      <rect fill={RUST} height="9" width="112" x="20" y="81" />
      <circle cx="132" cy="64" fill={RUST} r="26" />
      <circle cx="132" cy="64" fill="#fff" r="7" />
      <path d="M132 64 L176 40 L222 8" fill="none" stroke={INK} strokeLinejoin="round" strokeWidth="7" />
    </>
  ),
}

export const ServiceDrawing: React.FC<{ name: string }> = ({ name }) => {
  if (!DRAWINGS[name]) throw new Error(`content/pages: unknown drawing "${name}"`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 240 140">
      {DRAWINGS[name]}
    </svg>
  )
}
