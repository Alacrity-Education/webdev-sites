import React from 'react'

/* A small drawing for each printed product: white paper, black outline, one flat colour of the logo.
   The key is the product's name in content/pages. */
const C = '#00aeef'
const M = '#ec008c'
const Y = '#fff200'
const K = '#231f20'

const Lines: React.FC<{ x: number; y: number; w: number; n: number; gap?: number }> = ({ x, y, w, n, gap = 6 }) => (
  <path d={Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}h${i === n - 1 && n > 1 ? w * 0.6 : w}`).join('')} fill="none" strokeWidth="1.5" />
)

const DRAWINGS: Record<string, React.ReactNode> = {
  'cărți de vizită': (
    <>
      <path d="M30 12h52v32H30z" fill={C} />
      <path d="M14 28h52v32H14z" />
      <path d="M21 35h9v9h-9z" fill={K} />
      <Lines n={2} w={22} x={21} y={50} gap={5} />
    </>
  ),
  flyere: (
    <>
      <path d="M30 6h38v60H30z" />
      <path d="M30 6h38v30H30z" fill={M} />
      <Lines n={3} w={24} x={37} y={45} />
    </>
  ),
  pliante: (
    <>
      <path d="M12 14l24-6v50l-24 6z" />
      <path d="M36 8l24 6v50l-24-6z" fill={Y} />
      <path d="M60 14l24-6v50l-24 6z" />
      <Lines n={3} w={12} x={18} y={28} />
      <Lines n={3} w={12} x={66} y={26} />
    </>
  ),
  volante: (
    <>
      <path d="M46 8h24v46H46z" fill={C} />
      <path d="M36 13h24v46H36z" />
      <path d="M26 18h24v46H26z" />
      <Lines n={4} w={14} x={31} y={28} />
    </>
  ),
  agende: (
    <>
      <path d="M28 6h42v60H28z" fill={K} />
      <path d="M60 6h5v60h-5z" fill={Y} />
      <path d="M36 16h16v8H36z" />
    </>
  ),
  afișe: (
    <>
      <path d="M24 8h48v60H24z" />
      <circle cx="48" cy="32" fill={C} r="15" />
      <Lines n={2} w={32} x={32} y={55} />
      <path d="M32 4h8v8h-8zM56 4h8v8h-8z" fill={K} />
    </>
  ),
  postere: (
    <>
      <path d="M12 8h72v46l-12 12H12z" />
      <path d="M12 52l22-26 16 18 10-10 24 20-12 12H12z" fill={M} />
      <path d="M84 54H72v12z" />
    </>
  ),
  'bloc notes-uri': (
    <>
      <path d="M26 12h44v54H26z" />
      <path d="M26 12h44v11H26z" fill={Y} />
      <path d="M33 6v11M41 6v11M49 6v11M57 6v11M64 6v11" fill="none" />
      <Lines n={5} w={32} x={32} y={32} />
    </>
  ),
  mape: (
    <>
      <path d="M48 6h30v60H48z" />
      <path d="M18 6h30v60H18z" fill={C} />
      <path d="M48 44l30-8v30H48z" fill={C} />
      <path d="M54 12h18v26l-18 4z" />
    </>
  ),
  cataloage: (
    <>
      <path d="M22 60V12l8-6h46v48l-8 12H22z" />
      <path d="M22 12h46v54H22z" fill={M} />
      <path d="M22 12l8-6h46l-8 6z" />
      <path d="M68 12l8-6v48l-8 12z" />
      <path d="M30 22h30v10H30z" />
    </>
  ),
  broșuri: (
    <>
      <path d="M48 16C38 9 24 9 10 13v46c14-4 28-4 38 3z" />
      <path d="M48 16c10-7 24-7 38-3v46c-14-4-28-4-38 3z" />
      <path d="M56 20c7-3 14-3 22-2v18c-8-1-15-1-22 2z" fill={Y} />
      <path d="M18 23c8-1 15-1 22 2M18 31c8-1 15-1 22 2M18 39c8-1 15-1 22 2M56 47c7-3 14-3 22-2" fill="none" strokeWidth="1.5" />
    </>
  ),
  reviste: (
    <>
      <path d="M26 6h46v60H26z" fill={C} />
      <path d="M26 6h46v14H26z" />
      <path d="M32 13h34" fill="none" strokeWidth="5" />
      <circle cx="49" cy="38" r="9" />
      <path d="M33 66c0-11 7-17 16-17s16 6 16 17z" />
    </>
  ),
  newsletter: (
    <>
      <path d="M24 6h48v60H24z" />
      <path d="M30 13h36v8H30z" fill={M} />
      <Lines n={6} w={15} x={30} y={30} />
      <Lines n={2} w={15} x={51} y={54} />
      <path d="M51 28h15v19H51z" fill={M} />
    </>
  ),
  cărți: (
    <>
      <path d="M18 10h16v56H18z" fill={Y} />
      <path d="M34 6h14v60H34z" />
      <path d="M52 12l14-4 15 54-14 4z" fill={K} />
      <path d="M22 20h8M22 26h8M41 14v26" fill="none" />
    </>
  ),
  calendare: (
    <>
      <path d="M22 10h52v56H22z" />
      <path d="M22 10h52v16H22z" fill={C} />
      <path d="M34 4v12M62 4v12" fill="none" strokeWidth="3" />
      <path d="M22 36h52M22 46h52M22 56h52M35 26v40M48 26v40M61 26v40" fill="none" strokeWidth="1.5" />
    </>
  ),
  'pungi de hârtie': (
    <>
      <path d="M40 24V14c0-12 20-12 20 0v10" fill="none" />
      <path d="M26 22h40v44H26z" fill={M} />
      <path d="M66 22l10 6v32l-10 6z" />
      <path d="M36 28V16c0-13 20-13 20 0v12" fill="none" />
    </>
  ),
  wobblere: (
    <>
      <path d="M14 8v56h8V8z" fill={K} />
      <path d="M22 50c14 0 10-14 24-14" fill="none" strokeWidth="4" />
      <circle cx="62" cy="32" fill={Y} r="20" />
      <path d="M54 32h16M62 24v16" fill="none" strokeWidth="3" />
    </>
  ),
  stickere: (
    <>
      <path d="M48 8a28 28 0 1 0 28 28L56 32z" fill={C} />
      <path d="M48 8c10 4 24 16 28 28-8-4-14-4-20-4 0-8-2-16-8-24z" />
    </>
  ),
  'etichete autocolante': (
    <>
      <path d="M20 6h56v60H20z" />
      <path d="M27 13h18v11H27zM51 13h18v11H51zM27 31h18v11H27zM51 31h18v11H51zM27 49h18v11H27z" fill={M} />
      <path d="M51 49h18v11H51z" fill="none" strokeDasharray="3 3" strokeWidth="1.5" />
    </>
  ),
  'display-uri': (
    <>
      <path d="M58 20l20 46H58z" fill={K} />
      <path d="M24 6h36v60H24z" fill={Y} />
      <circle cx="42" cy="26" r="10" />
      <Lines n={2} w={22} x={31} y={48} />
    </>
  ),
  'foi cu antet': (
    <>
      <path d="M26 6h44v60H26z" />
      <path d="M33 13h9v9h-9z" fill={C} />
      <path d="M49 15h14M49 20h14" fill="none" strokeWidth="1.5" />
      <Lines n={5} w={30} x={33} y={33} />
    </>
  ),
  plicuri: (
    <>
      <path d="M12 14h72v46H12z" />
      <path d="M12 14l36 28 36-28z" fill={M} />
    </>
  ),
}

/** Left edge of each drawing, so that it lines up with the name below it. */
const LEFT: Record<string, number> = {
  'cărți de vizită': 14, flyere: 30, pliante: 12, volante: 26, agende: 28, afișe: 24, postere: 12, 'bloc notes-uri': 26,
  mape: 18, cataloage: 22, broșuri: 10, reviste: 26, newsletter: 24, cărți: 18, calendare: 22, 'pungi de hârtie': 26,
  wobblere: 14, stickere: 20, 'etichete autocolante': 20, 'display-uri': 24, 'foi cu antet': 26, plicuri: 12,
}

export const Glyph: React.FC<{ name: string }> = ({ name }) => {
  const drawing = DRAWINGS[name]
  if (!drawing) throw new Error(`content/pages: no drawing for the product "${name}"`)
  return (
    <svg aria-hidden="true" fill="#fff" stroke={K} strokeLinejoin="round" strokeWidth="2" viewBox={`${(LEFT[name] ?? 0) - 1} 0 96 72`}>
      {drawing}
    </svg>
  )
}
