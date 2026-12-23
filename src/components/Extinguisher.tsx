import React from 'react'

/** Where the letters of the firm's list a) to f) belong on the drawing. */
const LETTERS: [string, number, number][] = [
  ['a', 352, 470],
  ['b', 232, 340],
  ['c', 214, 128],
  ['d', 84, 420],
  ['e', 310, 826],
  ['f', 470, 262],
]

const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return `${(300 + r * Math.sin(a)).toFixed(1)} ${(198 - r * Math.cos(a)).toFixed(1)}`
}
/** A part of the gauge's scale; degrees clockwise from the top. */
const arc = (from: number, to: number) => `M${polar(from, 45)}A45 45 0 0 1 ${polar(to, 45)}`

/** Our own drawing of an extinguisher. With `letters` it stands on a scale and shows the six points of the check. */
export const Extinguisher: React.FC<{ letters?: boolean }> = ({ letters }) => (
  <svg
    aria-hidden={letters ? undefined : true}
    aria-label={letters ? 'Desen: stingător pe cântar, cu literele a–f la părțile verificate' : undefined}
    className={letters ? 'ext-drawing lettered' : 'ext-drawing'}
    preserveAspectRatio="xMidYMax meet"
    role={letters ? 'img' : undefined}
    viewBox={letters ? '20 60 540 810' : '20 60 540 700'}
  >
    {/* hose and horn */}
    <path d="M262 206C150 180 112 250 112 350V560" fill="none" stroke="#1b1f24" strokeWidth="24" />
    <path d="M98 548h28l22 128a6 6 0 0 1-6 7H82a6 6 0 0 1-6-7z" fill="#1b1f24" />
    {/* cylinder */}
    <path d="M180 392c0-88 54-124 120-124s120 36 120 124v358a18 18 0 0 1-18 18H198a18 18 0 0 1-18-18z" fill="#cb2a22" />
    <path d="M372 292c30 20 48 52 48 100v358a18 18 0 0 1-18 18h-30z" fill="#a91f19" />
    <path d="M194 752h212v22H194z" fill="#1b1f24" />
    {/* clip that holds the hose */}
    <path d="M100 384h84v20h-84z" fill="#1b1f24" />
    {/* label */}
    <path d="M214 430h172v210H214z" fill="#fff" />
    <path d="M214 430h172v46H214z" fill="#4a525b" />
    <path d="M232 502h136M232 528h136M232 554h96M232 598h136" stroke="#b9c2cc" strokeWidth="9" />
    {/* neck and valve */}
    <path d="M272 244h56v34h-56z" fill="#8b949e" />
    <path d="M262 160h84v84h-84z" fill="#4a525b" />
    {/* carrying handle and lever */}
    <path d="M330 176l168 30" stroke="#a91f19" strokeLinecap="round" strokeWidth="22" />
    <path d="M296 160l54-42 164 14" fill="none" stroke="#cb2a22" strokeLinecap="round" strokeLinejoin="round" strokeWidth="24" />
    {/* pin, ring and seal */}
    <path d="M378 118v68" stroke="#8b949e" strokeWidth="9" />
    <circle cx="378" cy="96" fill="none" r="19" stroke="#8b949e" strokeWidth="7" />
    <path d="M384 190c4 34 26 38 40 50" fill="none" stroke="#1e5cb3" strokeWidth="5" />
    <path d="M412 238l34-8 14 58-34 8z" fill="#1e5cb3" />
    {/* gauge */}
    <circle cx="300" cy="198" fill="#fff" r="60" stroke="#1b1f24" strokeWidth="9" />
    <path d={`${arc(-110, -42)}${arc(42, 110)}`} fill="none" stroke="#cb2a22" strokeWidth="13" />
    <path d={arc(-38, 38)} fill="none" stroke="#2f8f46" strokeWidth="13" />
    <path className="needle" d="M295 208l5-52 5 52z" fill="#1b1f24" />
    <circle cx="300" cy="198" fill="#1b1f24" r="8" />
    {letters && (
      <>
        <path d="M130 774h340v18H130z" fill="#8b949e" />
        <path d="M110 792h380v64H110z" fill="#4a525b" />
        {LETTERS.map(([l, x, y]) => (
          <g key={l}>
            <circle cx={x} cy={y} fill="#1e5cb3" r="25" stroke="#fff" strokeWidth="5" />
            <text fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle" x={x} y={y + 10}>
              {l}
            </text>
          </g>
        ))}
      </>
    )}
  </svg>
)
