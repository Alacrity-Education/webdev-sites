/** Own drawings. The road in the mark comes from the company's logo. */
const BLUE = '#006da3'
const DEEP = '#00547e'
const GROUND = '#26323a'
const STEEL = '#8b9ba5'
const GLASS = '#cfe6f4'
const SKY = '#eaf4fa'

export const Mark = () => (
  <svg className="mark" viewBox="0 0 64 48" width="64" height="48" aria-hidden="true">
    <path fill={BLUE} d="M0 0h64v22H0z" />
    <path fill={GROUND} d="M0 22h64v26H0z" />
    <path fill="#fff" d="M31 22h2l6 26H25z" />
  </svg>
)

const Wheel = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={GROUND} />
    <circle cx={x} cy={y} r={r * 0.48} fill={STEEL} />
    <circle cx={x} cy={y} r={r * 0.16} fill={GROUND} />
  </>
)

export const Tipper = () => (
  <svg className="tipper" viewBox="0 0 380 150" aria-hidden="true">
    <path fill={STEEL} d="M30 32c26-4 40-24 72-22 22 1 30-8 54-2 26 6 44 20 72 24z" />
    <path fill={BLUE} d="M8 30h238l-6 68H34z" />
    <path fill={DEEP} d="M8 30h238l-1 10H11zM78 40h7l4 58h-7zM134 40h7l1 58h-7zM190 40h7l-3 58h-7z" />
    <path fill={GROUND} d="M22 98h340v14H22z" />
    <path fill={BLUE} d="M258 26h66c7 0 12 4 14 11l14 42c2 5 3 8 3 13v18H258z" />
    <path fill={GLASS} d="M290 38h32c3 0 5 1 6 4l12 34h-50z" />
    <path fill={DEEP} d="M284 38h3v66h-3zM294 84h14v4h-14z" />
    <path fill="#fff" d="M344 90h11v9h-11z" />
    <path fill={GROUND} d="M250 100h112v14H250z" />
    <Wheel x={62} y={126} r={24} />
    <Wheel x={116} y={126} r={24} />
    <Wheel x={306} y={126} r={24} />
  </svg>
)

/** Ground level is at y = 300; the pipe lies between 350 and 374, in line with .hero-pipe. */
export const Digger = () => (
  <svg className="digger" viewBox="0 0 640 420" aria-hidden="true">
    {/* trench, earth and the uncovered pipe */}
    <path fill={SKY} d="M58 299h196l-20 95H80z" />
    <path fill={STEEL} d="M250 300c10-8 16-22 30-22 12 0 14-10 27-7 14 3 22 21 34 29z" />
    <path fill="#2b93cc" d="M69 350h174l-5 24H74z" />
    <path fill="#9fd0ec" d="M70 354h172l-1 5H71z" />
    <path fill={BLUE} d="M103 344h12v36h-12zM199 344h12v36h-12z" />
    {/* boom, stick and bucket */}
    <path fill={DEEP} d="M478 224 330 30c-6-8-14-10-23-7L200 78c-7 4-9 11-5 18s10 8 17 5l95-34 126 160z" />
    <path fill={STEEL} d="m414 214 9-6-79-124-9 6zM322 26l-3-9-92 24 3 9z" />
    <path fill={BLUE} d="M232 40c7 3 9 9 6 16L174 252c-2 6-6 8-11 7-6-1-8-6-7-12l43-196c3-11 18-17 33-11z" />
    <path fill={STEEL} d="m202 70-7-3-46 142 7 3z" />
    <path fill={GROUND} d="M150 232h26c14 12 22 30 20 50-2 24-22 40-48 42l-28 2 6-14c18-8 26-22 24-44z" />
    <path fill={STEEL} d="m120 326-10 8 24-2 6-8z" />
    <circle cx="208" cy="88" r="7" fill="#fff" />
    <circle cx="163" cy="242" r="6" fill="#fff" />
    {/* tracks, body and cab */}
    <path fill={GROUND} d="M452 234h70v24h-70z" />
    <rect x="368" y="252" width="236" height="49" rx="24" fill={GROUND} />
    <rect x="380" y="262" width="212" height="28" rx="14" fill={STEEL} />
    {[396, 432, 468, 504, 540, 576].map((x) => <circle key={x} cx={x} cy="276" r="9" fill={GROUND} />)}
    <path fill={BLUE} d="M392 166h172c30 0 48 12 48 34v28c0 8-5 12-12 12H392z" />
    <path fill={DEEP} d="M560 166h4c30 0 48 12 48 34v28c0 8-5 12-12 12h-40z" />
    <path fill="#fff" d="M496 184h46v6h-46zM496 198h46v6h-46zM496 212h46v6h-46z" />
    <path fill={BLUE} d="M404 96h58c10 0 16 6 16 16v128h-92v-78z" />
    <path fill={GLASS} d="M412 108h26v60h-40v-5zM446 108h16c3 0 4 1 4 4v56h-20z" />
    <path fill={GROUND} d="M398 90h76v7h-76z" />
  </svg>
)
