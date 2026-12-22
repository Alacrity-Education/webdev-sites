'use client'
import React, { useState } from 'react'

/** The two profiles IMCOP sells, over half a tile: low at the ends, high in the middle. */
const H = 118 // visible height of a row
const LOW = 40
const HIGH = 15
const PROFILES = {
  avantaj: { name: 'Avantaj', edge: (dy: number) => `C18 ${LOW + dy} 32 ${HIGH + dy} 50 ${HIGH + dy}S82 ${LOW + dy} 100 ${LOW + dy}` },
  clasic: { name: 'Clasic', edge: (dy: number) => `H17L33 ${HIGH + dy}H67L83 ${LOW + dy}H100` },
}
type Profile = keyof typeof PROFILES

/** The six colours shown on imcop.ro for both profiles; flat values measured from the company's samples. */
const COLOURS = [
  { id: 'teracot', name: 'teracot', hex: '#c4694a' },
  { id: 'rosu', name: 'roșu închis', hex: '#953d31' },
  { id: 'antic', name: 'antic', hex: '#744240' },
  { id: 'maro', name: 'maro', hex: '#4f3730' },
  { id: 'negru', name: 'negru', hex: '#37383c' },
  { id: 'gri', name: 'gri', hex: '#918d88' },
] as const

const SHADE: Record<Profile, [number, string, number][]> = {
  // offset, colour, opacity across one wave
  avantaj: [[0, '#000', 0.22], [0.2, '#fff', 0.05], [0.4, '#fff', 0.24], [0.56, '#fff', 0.04], [0.8, '#000', 0.3], [1, '#000', 0.22]],
  clasic: [[0, '#000', 0.12], [0.17, '#000', 0.12], [0.171, '#fff', 0.3], [0.33, '#fff', 0.3], [0.331, '#fff', 0.1], [0.67, '#fff', 0.1], [0.671, '#000', 0.34], [0.83, '#000', 0.34], [0.831, '#000', 0.12], [1, '#000', 0.12]],
}

/** The slope is the one of the red shape in the logo. */
const SLOPE = 93.1 / 71.9
const [VW, VH] = [900, 680]
const TOP = VH / SLOPE
const RIDGE = Math.hypot(TOP, VH)

/** One ridge tile. */
const Cap = ({ x, className }: { x: number; className?: string }) => (
  <g className={className} transform={`translate(${x} 0)`}>
    <path d="M0-24Q-7 0 0 24H112V-24z" fill="currentColor" />
    <path d="M0-24Q-7 0 0 24H112V-24z" fill="url(#r-cap)" />
    <path d="M0-24Q-7 0 0 24h7Q0 0 7-24z" fill="#000" fillOpacity=".32" />
  </g>
)

function Roof({ profile, colour }: { profile: Profile; colour: (typeof COLOURS)[number] }) {
  const { edge, name } = PROFILES[profile]
  const body = (dy: number) => `M0 0V${LOW + dy}${edge(dy)}V0z`
  return (
    <svg
      aria-label={`Desen: acoperiș cu țiglă ${name}, culoarea ${colour.name}`}
      className="roof"
      preserveAspectRatio="xMinYMax slice"
      role="img"
      style={{ color: colour.hex }}
      viewBox={`0 0 ${VW} ${VH}`}
    >
      <defs>
        <linearGradient id="r-shade">
          {SHADE[profile].map(([o, c, a]) => (
            <stop key={o} offset={o} stopColor={c} stopOpacity={a} />
          ))}
        </linearGradient>
        <linearGradient id="r-cap" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".3" />
          <stop offset="1" stopColor="#000" stopOpacity=".34" />
        </linearGradient>
        <pattern height={H} id="r-row" patternUnits="userSpaceOnUse" width="100">
          <path d={`M0 0H100V${H}H0z`} fill="currentColor" />
          <path d={`M0 0H100V${H}H0z`} fill="url(#r-shade)" />
          {/* The row above: its shadow, its underside, then the tile itself. */}
          <path d={body(15)} fill="#14100f" fillOpacity=".62" />
          <path d={body(0)} fill="currentColor" />
          <path d={body(0)} fill="#000" fillOpacity=".34" />
          <path d={body(-6)} fill="currentColor" />
          <path d={body(-6)} fill="url(#r-shade)" />
        </pattern>
        <pattern height={H} id="r-tone" patternUnits="userSpaceOnUse" width="200">
          <path d={`M0 0V${H}M200 0V${H}`} stroke="#000" strokeOpacity=".3" strokeWidth="3" />
        </pattern>
        <pattern height="100" id="r-antic" patternUnits="userSpaceOnUse" width="400">
          <path d="M22 0h20v100h-20zM128 0h34v100h-34zM246 0h16v100h-16zM330 0h28v100h-28z" fill="#2c2a3a" fillOpacity=".34" />
          <path d="M66 0h10v100h-10zM196 0h12v100h-12zM296 0h14v100h-14z" fill="#c98a63" fillOpacity=".3" />
        </pattern>
        <clipPath id="r-clip">
          <path d={`M0 ${VH}L${TOP} 0H${VW}V${VH}z`} />
        </clipPath>
      </defs>
      <g clipPath="url(#r-clip)">
        <path d={`M0 0H${VW}V${VH}H0z`} fill="url(#r-row)" />
        <path d={`M0 0H${VW}V${VH}H0z`} fill="url(#r-tone)" />
        {colour.id === 'antic' && <path d={`M0 0H${VW}V${VH}H0z`} fill="url(#r-antic)" />}
      </g>
      {/* The hip, covered with ridge tiles that overlap upwards; on narrow screens the ridge closes the top. */}
      <g transform={`translate(0 ${VH}) rotate(${(-Math.atan(SLOPE) * 180) / Math.PI})`}>
        <path d={`M-20 24H${RIDGE - 10}V34H-20z`} fill="#14100f" fillOpacity=".5" />
        {Array.from({ length: 10 }, (_, i) => (
          <Cap className={i === 9 ? 'hip-top' : undefined} key={i} x={i * 98 - 60} />
        ))}
      </g>
      <g className="ridge" transform={`translate(${TOP - 26} 4)`}>
        <path d={`M20 24H${VW - TOP + 40}V36H20z`} fill="#14100f" fillOpacity=".5" />
        {Array.from({ length: 5 }, (_, i) => (
          <Cap key={i} x={i * 98} />
        ))}
      </g>
    </svg>
  )
}

/** First screen of the home page. The visitor changes the profile and the colour of the drawn roof. */
export function RoofHero({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile>('avantaj')
  const [colour, setColour] = useState<(typeof COLOURS)[number]>(COLOURS[0])
  return (
    <section className="hero-roof">
      <div className="wrap">
        <div className="hero-text">
          {children}
          <form className="try">
            <fieldset>
              <legend>Profil</legend>
              <div className="try-row">
                {(Object.keys(PROFILES) as Profile[]).map((p) => (
                  <label className="pill" key={p}>
                    <input checked={profile === p} name="profil" onChange={() => setProfile(p)} type="radio" value={p} />
                    <span>{PROFILES[p].name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>
                Culoare: <span aria-live="polite">{colour.name}</span>
              </legend>
              <div className="try-row">
                {COLOURS.map((c) => (
                  <label className="dot" key={c.id}>
                    <input checked={colour.id === c.id} name="culoare" onChange={() => setColour(c)} type="radio" value={c.id} />
                    <span style={{ background: c.hex }} title={c.name}>
                      <span className="sr">{c.name}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </form>
          <p className="try-note">
            Desen orientativ. Mostrele fotografiate sunt la <a href={`/produse/${profile}#culori`}>culorile {PROFILES[profile].name}</a>.
          </p>
        </div>
      </div>
      <Roof colour={colour} profile={profile} />
    </section>
  )
}
