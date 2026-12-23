/** Small drawings for the services, one line weight and the colours of the logo. */
const BLUE = '#0070c0'
const DEEP = '#00425a'
const PALE = '#bfe2f8'

/** A trailer seen from above. */
const Trailer = () => (
  <>
    <rect x="8" y="22" width="156" height="56" rx="3" fill="#fff" stroke={DEEP} strokeWidth="3" />
    <path fill={DEEP} d="M170 28h14q8 0 8 8v28q0 8-8 8h-14z" />
  </>
)

export const loads = {
  grupaj: (
    <><Trailer />
      <path fill={BLUE} d="M14 28h34v20H14zM14 52h20v20H14z" />
      <path fill={PALE} d="M52 28h22v44H52zM38 52h10v20H38z" />
      <path fill={DEEP} d="M78 28h36v18H78zM78 50h16v22H78z" />
      <path fill={PALE} d="M98 50h16v22H98z" /></>
  ),
  complet: (
    <><Trailer /><path fill={BLUE} d="M14 28h144v44H14z" /><path stroke="#fff" strokeWidth="2" d="M50 28v44M86 28v44M122 28v44M14 50h144" /></>
  ),
  adr: (
    <>
      <path fill={DEEP} d="M8 68h184v8H8z" />
      <circle cx="34" cy="78" r="9" fill={DEEP} /><circle cx="56" cy="78" r="9" fill={DEEP} /><circle cx="170" cy="78" r="9" fill={DEEP} />
      <rect x="8" y="8" width="184" height="58" rx="3" fill={PALE} />
      {/* the plain orange plate of ADR vehicles */}
      <rect x="66" y="19" width="68" height="36" rx="2" fill="#f58a07" stroke="#111" strokeWidth="3" />
    </>
  ),
  agabaritic: (
    <>
      <path fill={DEEP} d="M44 64h112v8H44zM160 34h16q3 0 4 3l10 17v18h-30z" />
      <circle cx="60" cy="76" r="8" fill={DEEP} /><circle cx="80" cy="76" r="8" fill={DEEP} /><circle cx="172" cy="76" r="8" fill={DEEP} />
      <path fill={BLUE} d="M8 24h142v36H8z" />
      <path stroke="#fff" strokeWidth="2" d="M8 42h142" />
    </>
  ),
  depozitare: (
    <>
      <path stroke={DEEP} strokeWidth="4" d="M12 10v74M100 10v74M188 10v74M10 46h180M10 82h180" />
      <path fill={BLUE} d="M20 22h32v22H20zM108 58h42v22h-42z" />
      <path fill={PALE} d="M56 28h34v16H56zM20 54h26v26H20zM154 66h26v14h-26zM108 18h30v26h-30z" />
      <path fill={DEEP} d="M50 62h36v18H50zM142 30h38v14h-38z" />
    </>
  ),
}

export const Load = ({ kind }: { kind: keyof typeof loads }) => (
  <svg className="load" viewBox="0 0 200 92" aria-hidden="true" focusable="false">{loads[kind]}</svg>
)
