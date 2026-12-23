import React from 'react'

/** The logo's star of life, drawn in a 61 x 61 box. */
const Star: React.FC<{ transform: string }> = ({ transform }) => (
  <g transform={transform}>
    <g fill="#00007b" stroke="#fff" strokeWidth="7">
      {[0, 60, 120].map((a) => (
        <rect height="60" key={a} transform={`rotate(${a} 30.75 30.5)`} width="15" x="23.25" y=".5" />
      ))}
    </g>
    {[0, 60, 120].map((a) => (
      <rect fill="#00007b" height="60" key={a} transform={`rotate(${a} 30.75 30.5)`} width="15" x="23.25" y=".5" />
    ))}
    <path
      d="M127 876 c-16 -6 -28 -30 -21 -39 1 -2 6 -5 10 -7 10 -4 25 -17 26 -21 2 -5 0 -6 -11 -10 -13 -4 -13 -4 -18 6 -7 13 -19 15 -33 5 -27 -18 -27 -18 -38 -39 -12 -21 -13 -44 -1 -64 2 -4 5 -12 7 -16 17 -48 51 -70 48 -32 -1 7 -1 7 -8 16 -2 3 -6 9 -8 14 -3 5 -6 12 -8 16 -5 9 -6 16 -6 34 -1 19 3 27 20 40 7 5 30 8 39 5 10 -4 17 -1 22 9 1 3 4 8 8 11 12 11 11 52 -2 65 -7 7 -18 10 -26 7z M117 769 c-8 -5 -8 -6 -8 -52 0 -30 0 -44 2 -54 1 -11 1 -16 0 -28 -1 -17 -1 -32 2 -45 0 -5 1 -17 2 -28 1 -23 2 -25 9 -28 8 -3 8 -3 4 -13 -1 -4 -17 -20 -24 -25 -30 -19 -38 -82 -13 -94 11 -6 18 -5 20 2 0 4 -1 6 -7 18 -4 8 -6 15 -4 19 2 5 16 22 21 24 2 1 5 4 6 5 5 9 20 30 26 37 3 4 8 10 10 14 9 13 16 21 20 24 10 8 14 30 8 51 -5 20 -28 11 -24 -10 3 -21 -5 -42 -16 -42 -9 0 -9 13 0 34 3 6 3 8 4 16 0 5 0 13 1 17 1 7 3 127 2 142 0 11 -4 14 -20 16 -14 3 -17 2 -21 0z M138 467 c-10 -2 -10 -3 -12 -9 -1 -2 -2 -7 -4 -10 -4 -8 -4 -10 -3 -18 1 -4 2 -12 2 -21 0 -8 0 -18 1 -22 0 -4 1 -23 1 -41 1 -39 1 -37 9 -42 10 -6 10 -8 2 -21 -5 -7 -7 -10 -12 -13 -8 -5 -13 -19 -11 -28 1 -9 15 -8 16 1 1 2 3 6 4 9 9 14 14 20 19 25 4 4 6 8 8 14 3 7 4 8 9 11 15 10 14 55 -1 55 -7 0 -8 -5 -9 -27 0 -22 -1 -24 -6 -24 -2 0 -3 1 -4 2 -2 4 0 65 3 87 2 17 2 70 0 72 -2 2 -1 2 -12 0z M127 228 c-3 -7 -2 -11 0 -18 2 -5 2 -7 1 -12 -1 -14 -1 -22 5 -52 3 -15 3 -16 5 -7 5 19 6 45 2 57 -1 6 -2 11 -2 17 0 18 -8 28 -11 15z"
      fill="#fff"
      transform="translate(23 2) scale(.0625) translate(0.000000,928.000000) scale(1.000000,-1.000000)"
    />
  </g>
)

const Wheel: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 508)`}>
    <circle fill="#1c2523" r="66" />
    <circle fill="#8d9894" r="40" />
    <circle fill="#5b6864" r="29" />
    <circle fill="#c4ccc9" r="13" />
  </g>
)

/** One of the firm's ambulances from the side, drawn after its photo umanserv.ro/5.jpg. The tyres stand on the lower edge. */
export const Van: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-label="Desen: ambulanță Uman Serv bej, cu bandă portocalie" className={className} role="img" viewBox="0 0 900 574">
    <g fill="#1f5fd0">
      <rect height="26" rx="5" width="24" x="92" y="8" />
      <rect height="30" rx="5" width="24" x="620" y="22" />
    </g>
    {/* Body, with the bonnet on the right */}
    <path d="M34 74Q36 32 76 32H610Q704 36 734 76Q748 98 760 150L806 290L868 330Q882 340 882 360V470H34Z" fill="#e9dfb8" />
    <path d="M34 74Q36 32 76 32H610Q704 36 734 76L742 96Q700 66 610 62H34Z" fill="#f4511e" />
    <path d="M34 280H803L806 290L868 330Q882 340 882 360H34Z" fill="#f4511e" />
    <path d="M22 452H890V480Q890 488 882 488H30Q22 488 22 480Z" fill="#54605c" />
    {/* Windows */}
    <rect fill="#26302e" height="146" rx="10" width="190" x="420" y="118" />
    <path d="M654 122H718Q732 122 737 136L782 268H654Z" fill="#26302e" />
    <path d="M654 122H690L742 268H654Z" fill="#33403d" />
    {/* Doors, rail and handles */}
    <g fill="none" stroke="#a79d78" strokeWidth="3">
      <path d="M402 66V452M632 66V452" />
    </g>
    <path d="M804 290V452" fill="none" stroke="#a79d78" strokeWidth="3" />
    <rect fill="#26302e" height="13" rx="4" width="250" x="150" y="322" />
    <rect fill="#26302e" height="34" rx="5" width="16" x="582" y="314" />
    <rect fill="#26302e" height="14" rx="4" width="40" x="650" y="318" />
    <rect fill="#26302e" height="26" rx="4" width="80" x="296" y="92" />
    {/* Lights and mirror */}
    <path d="M846 366H882V404H858Q846 404 846 392Z" fill="#fff" />
    <path d="M846 404H882V420H852Q846 420 846 412Z" fill="#ffa726" />
    <rect fill="#c62828" height="56" rx="4" width="14" x="34" y="380" />
    <path d="M782 186h22q10 0 10 10v58q0 10-10 10h-14z" fill="#26302e" />
    {/* Wheel arches */}
    <path d="M124 488a88 88 0 0 1 176 0zM642 488a88 88 0 0 1 176 0z" fill="#3a4441" />
    <Wheel x={212} />
    <Wheel x={730} />
    <Star transform="translate(464 140) scale(1.68)" />
    <text className="van-text" fill="#00007b" fontSize="50" x="58" y="178">
      AMBULANȚĂ
    </text>
    <text className="van-text" fill="#c62828" fontSize="50" x="58" y="240">
      UMAN <tspan fontSize="40">SERV</tspan>
    </text>
  </svg>
)
