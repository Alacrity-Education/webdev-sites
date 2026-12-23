import React from 'react'

/** Point-symmetric halves of the mark: a square frame cut by an S, redrawn from the logo on siselec.ro. */
export const MARK = [
  'M78 288H127V754H316C316 690 290 612 246 530C208 460 184 402 184 342C184 236 262 118 372 68C388 62 394 78 380 86C300 138 254 232 254 330C254 418 302 500 346 574C384 640 404 690 404 760V808H78Z',
  'M598 808H549V342H360C360 406 386 484 430 566C468 636 492 694 492 754C492 860 414 978 304 1028C288 1034 282 1018 296 1010C376 958 422 864 422 766C422 678 374 596 330 522C292 456 272 406 272 336V288H598Z',
]

/** The letters of the logo as strokes, on a grid taken from the original. */
const WORD =
  'M215 632H128Q113 632 113 647V657Q113 672 128 672H198Q213 672 213 687V697Q213 712 198 712H105M254 624V720M398 632H311Q296 632 296 647V657Q296 672 311 672H381Q396 672 396 687V697Q396 712 381 712H288M535 632H448Q433 632 433 647V697Q433 712 448 712H535M433 672H535M568 624V697Q568 712 583 712H655M792 632H705Q690 632 690 647V697Q690 712 705 712H792M690 672H792M928 632H838Q823 632 823 647V697Q823 712 838 712H928'

export const Logo: React.FC = () => (
  <svg aria-label="Siselec" className="logo" height="56" role="img" viewBox="0 0 224 56" width="224">
    <defs>
      <linearGradient gradientUnits="userSpaceOnUse" id="siselec" x1="0" x2="0" y1="68" y2="1028">
        <stop offset=".15" stopColor="#1061a6" />
        <stop offset=".5" stopColor="#1797eb" />
        <stop offset=".8" stopColor="#2ad257" />
      </linearGradient>
    </defs>
    <g fill="url(#siselec)" transform="translate(-4 -3.6) scale(.0577)">
      {MARK.map((d) => (
        <path d={d} key={d} />
      ))}
    </g>
    <path className="logo-word" d={WORD} transform="translate(26.5 -106) scale(.2)" />
  </svg>
)
