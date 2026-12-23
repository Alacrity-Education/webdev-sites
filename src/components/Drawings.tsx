/** The winding road of the logo, seen from above. The vans use the same line as their CSS offset-path (globals.css). */
export const ROAD = 'M800 780C800 600 1160 600 1160 430S900 330 900 190 1240 90 1300-120'

export const Road = ({ vans = false }: { vans?: boolean }) => (
  <svg className="road-art" viewBox="0 0 1440 640" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <g fill="none">
      <path d={ROAD} stroke="#191516" strokeWidth="176" />
      <path d={ROAD} stroke="#fff" strokeWidth="154" />
      <path d={ROAD} stroke="#191516" strokeWidth="148" />
      <path d={ROAD} stroke="#fff" strokeWidth="5" strokeDasharray="38 30" />
    </g>
    {vans && (
      <>
        <g className="go go-1"><g transform="translate(0 37) scale(.82)"><TopVan /></g></g>
        <g className="go go-2"><g transform="translate(0 37) scale(.82)"><TopTarp /></g></g>
        <g className="go go-3"><g transform="translate(0 -37) scale(.74) rotate(180)"><TopVan small /></g></g>
      </>
    )}
  </svg>
)

const Mirrors = ({ x }: { x: number }) => <path d={`M${x}-26l-7-12h9l7 12zM${x} 26l-7 12h9l7-12z`} fill="#fff" />

/** From above, front to the right. */
const TopVan = ({ small }: { small?: boolean }) => {
  const back = small ? -58 : -88
  return (
    <>
      <Mirrors x={48} />
      <path d={`M${back + 6}-29H62Q86-27 86 0T62 29H${back + 6}Q${back} 29 ${back} 23V-23Q${back}-29 ${back + 6}-29z`} fill="#fff" />
      <path d="M36-24 55-21Q61 0 55 21L36 24Q42 0 36-24z" fill="#191516" />
      <path d={small ? 'M-40-19H18M-40 0H18M-40 19H18' : 'M-70-19H20M-70 0H20M-70 19H20'} stroke="#c3cdce" strokeWidth="3" fill="none" />
    </>
  )
}
const TopTarp = () => (
  <>
    <Mirrors x={54} />
    <path d="M22-27H66Q88-25 88 0T66 27H22z" fill="#1f9fa5" />
    <path d="M42-23 60-20Q66 0 60 20L42 23Q47 0 42-23z" fill="#191516" />
    <rect x="-98" y="-33" width="124" height="66" rx="3" fill="#fff" />
    <path d="M-74-33V33M-48-33V33M-22-33V33M4-33V33" stroke="#c3cdce" strokeWidth="3" />
  </>
)

const Wheel = ({ x }: { x: number }) => (
  <><circle cx={x} cy="116" r="19" fill="#191516" /><circle cx={x} cy="116" r="8" fill="#fff" /></>
)

/** From the side, front to the right, all at one scale; the wheels stand on y = 135. */
export const SideView = ({ id }: { id: 'panel' | 'tarp' | 'van' }) => (
  <svg className="side" viewBox="0 0 340 135" aria-hidden="true">
    {id === 'panel' && (
      <>
        <path d="M12 116V24Q12 10 26 10H218Q236 10 246 22L276 62 312 71Q326 75 326 90V116z" fill="#1f9fa5" />
        <path d="M212 26H226Q232 26 236 31L258 62H212z" fill="#191516" />
        <path d="M200 16V108M112 16V108M24 66H190" stroke="#137a80" strokeWidth="3" fill="none" />
        <path d="M12 106H326V116H12z" fill="#191516" />
        <Wheel x={66} /><Wheel x={272} />
      </>
    )}
    {id === 'tarp' && (
      <>
        <path d="M218 116V28Q220 22 228 22H234Q246 22 254 33L276 64 314 73Q328 77 328 92V116z" fill="#1f9fa5" />
        <path d="M230 34H236Q241 34 245 40L262 64H230z" fill="#191516" />
        <path d="M6 4H212V98H6z" fill="#e3f1f1" stroke="#1f9fa5" strokeWidth="4" />
        <path d="M47 6V84M88 6V84M129 6V84M170 6V84" stroke="#1f9fa5" strokeWidth="2.5" />
        <path d="M4 82H214V100H4z" fill="#137a80" />
        <path d="M4 100H328V116H4z" fill="#191516" />
        <Wheel x={62} /><Wheel x={276} />
      </>
    )}
    {id === 'van' && (
      <g transform="translate(-54)">
        <path d="M66 118V52Q66 40 78 40H186Q200 40 210 50L232 74 258 80Q270 84 270 96V118z" fill="#1f9fa5" />
        <path d="M172 53H188Q194 53 198 57L214 74H172z" fill="#191516" />
        <path d="M160 46V108M78 82H150" stroke="#137a80" strokeWidth="3" fill="none" />
        <path d="M66 108H270V118H66z" fill="#191516" />
        <Wheel x={106} /><Wheel x={226} />
      </g>
    )}
  </svg>
)
