import React from 'react'

/**
 * One street in four drawings, one for each service. They share the ground line and the edges,
 * so side by side they read as one scene. Red marks what the company protects or watches with.
 */
const INK = '#141515'
const RED = '#dd2a1b'
const GREY = '#c3c8ca'
const MID = '#8b9194'

/** A person, standing on the ground line. `x` is the middle. */
const Person: React.FC<{ x: number; coat: string; children?: React.ReactNode }> = ({ x, coat, children }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-11 172h22l-1 58H2l-2-42-2 42h-8z" fill={INK} />
    <path d="M-10 119h20q8 1 9 10l3 44h-8l-3-30v35h-22v-35l-3 30h-8l3-44q1-9 9-10z" fill={coat} />
    <rect fill={MID} height="8" width="8" x="-4" y="112" />
    <circle cy="104" fill={MID} r="10" />
    {children}
  </g>
)

const DRAWINGS: Record<string, React.ReactNode> = {
  monitorizare: (
    <>
      <path d="M118 230V108l58-34v34l58-34v34l58-34v34l68-34v156z" fill="#fff" />
      <path d="M118 108l58-34v34zM176 108l58-34v34zM234 108l58-34v34zM292 108l68-34v34z" fill={GREY} />
      <path d="M176 74v34M234 74v34M292 74v34M118 108h242" fill="none" stroke={INK} strokeWidth="4" />
      <path d="M118 230V106M358 230V74" stroke={INK} strokeWidth="4" />
      <path d="M150 166h64v64h-64zM246 166h64v64h-64z" fill={GREY} />
      <path d="M150 182h64M150 198h64M150 214h64M246 182h64M246 198h64M246 214h64" stroke="#fff" strokeWidth="3" />
      <path d="M88 55L338 230H104z" fill={RED} opacity=".2" />
      <path d="M56 230V34" stroke={INK} strokeWidth="7" />
      <path d="M56 46h20" stroke={INK} strokeWidth="5" />
      <g transform="rotate(35 74 46)">
        <rect fill={INK} height="21" rx="3" width="44" x="56" y="35" />
        <rect fill={RED} height="21" width="8" x="100" y="35" />
      </g>
    </>
  ),
  paza: (
    <>
      <path d="M44 100h92v130H44z" fill="#fff" />
      <path d="M34 86h112v14H34z" fill={INK} />
      <path d="M58 118h64v44H58z" fill={GREY} />
      <path d="M44 178h92" stroke={INK} strokeWidth="4" />
      <Person coat={INK} x={184}>
        <path d="M-12 101q1-12 12-12t12 12zM-12 98h27v4h-27z" fill={INK} />
        <path d="M3 128h9v7q-1 4-4.500 5.500Q4 139 3 135z" fill={RED} />
        <path d="M-12 160h24v5h-24z" fill="#fff" />
      </Person>
      <path d="M222 150h22v80h-22z" fill={INK} />
      <path d="M236 162h124v14H236z" fill="#fff" />
      <path d="M252 162h22v14h-22zM296 162h22v14h-22zM340 162h20v14h-20z" fill={RED} />
    </>
  ),
  alarma: (
    <>
      <path d="M78 26h204v204H78z" fill="#fff" />
      <path d="M70 16h220v12H70z" fill={INK} />
      {[44, 94, 144].flatMap((y) => [96, 142, 188, 234].map((x) => (x === 188 && y === 94 ? null : <path d={`M${x} ${y}h30v34h-30z`} fill={GREY} key={`${x}-${y}`} />)))}
      <path d="M188 94h30v34h-30z" fill={RED} />
      <path d="M203 94v34" stroke="#fff" strokeWidth="3" />
      <path d="M228 98q9 13 0 26M238 92q14 19 0 38M178 98q-9 13 0 26M168 92q-14 19 0 38" fill="none" stroke={RED} strokeLinecap="round" strokeWidth="5" />
      <path d="M160 190h40v40h-40z" fill={INK} />
      <path d="M150 184h60v6h-60z" fill={INK} />
      <path d="M96 194h40v36H96zM224 194h40v36h-40z" fill={GREY} />
      <rect fill={RED} height="12" rx="2" width="16" x="172" y="166" />
    </>
  ),
  'garda-de-corp': (
    <>
      <g transform="translate(236 52) rotate(-14)">
        <path d="M-58-6h84q18 1 26 9-10 7-26 7h-74q-8 0-10-6z" fill={INK} />
        <path d="M-58-4l-10-22h12l14 20zM-10 4l-24 26h12L14 6zM-6-5l-16-16h9L10-5z" fill={INK} />
      </g>
      <Person coat={GREY} x={64}>
        <path d="M14 172h22v17H14zM20 172v-5h10v5" fill={MID} stroke={MID} strokeWidth="2" />
      </Person>
      <Person coat={INK} x={120}>
        <path d="M-5 119h10l-5 20z" fill="#fff" />
        <path d="M-2 121h4l2 18-4 6-4-6z" fill={RED} />
        <path d="M-10 102q-1-9 10-9t10 9q-9-5-20 0z" fill={INK} />
      </Person>
      <path d="M160 208v-22q1-8 12-10l24-5 22-23q5-5 14-5h48q9 0 14 6l18 21 22 4q12 2 12 12v22z" fill={INK} />
      <path d="M208 171l17-18q3-3 8-3h15v21zM256 150h22q6 0 9 4l14 17h-45z" fill={GREY} />
      <path d="M160 188h14v8h-14z" fill="#fff" />
      <path d="M334 188h12v8h-12z" fill={RED} />
      <circle cx="198" cy="210" fill={INK} r="20" />
      <circle cx="308" cy="210" fill={INK} r="20" />
      <circle cx="198" cy="210" fill={GREY} r="9" />
      <circle cx="308" cy="210" fill={GREY} r="9" />
    </>
  ),
}

export const Drawing: React.FC<{ of: string }> = ({ of }) => {
  if (!DRAWINGS[of]) throw new Error(`Street: no drawing "${of}"`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 360 230">
      {DRAWINGS[of]}
    </svg>
  )
}
