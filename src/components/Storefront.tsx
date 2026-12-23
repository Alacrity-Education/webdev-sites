import React from 'react'

const GREEN = '#49d12e'
const DARK = '#1a7431'
const INK = '#0c2a14'

/** Vertical blinds behind a window. */
const Blinds: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g fill="#a5ddc9">
    {Array.from({ length: Math.floor(w / 18) }, (_, i) => (
      <rect height={h} key={i} width="11" x={x + 4 + i * 18} y={y} />
    ))}
  </g>
)

const Window: React.FC<{ x: number; w: number }> = ({ x, w }) => (
  <g>
    <rect fill="#dff3ec" height="92" width={w} x={x} y="76" />
    <Blinds h={92} w={w} x={x} y={76} />
    <rect fill="#dff3ec" height="204" width={w} x={x} y="182" />
    <Blinds h={204} w={w} x={x} y={182} />
    <path
      d={`M${x + w / 2 - 15} 240h30v29h29v30h-29v29h-30v-29h-29v-30h29z`}
      fill={DARK}
      stroke="#fff"
      strokeLinejoin="round"
      strokeWidth="7"
    />
  </g>
)

/** The pharmacy's front, drawn after the photo it publishes: green frames, blinds, a cross on each window, the name over the door. */
export const Storefront: React.FC = () => (
  <svg
    aria-label="Desen: fațada farmaciei Apoteca, cu tâmplărie verde, câte o cruce verde pe fiecare geam și numele deasupra ușii"
    className="storefront"
    role="img"
    viewBox="0 0 660 460"
  >
    <rect fill={GREEN} height="404" width="660" y="62" />
    <Window w={196} x={14} />
    <Window w={196} x={450} />
    <rect fill="#33443a" height="60" width="210" y="400" />
    <rect fill="#33443a" height="60" width="210" x="450" y="400" />
    <rect fill="#e8eeea" height="8" width="216" y="394" />
    <rect fill="#e8eeea" height="8" width="216" x="444" y="394" />
    {/* over the door */}
    <rect fill={INK} height="92" width="212" x="224" y="76" />
    <path d="M232 146Q330 112 428 146" fill="none" id="apoteca-arc" />
    <text fill="#fff" fontSize="35" fontWeight="900" letterSpacing="1" textAnchor="middle">
      <textPath href="#apoteca-arc" startOffset="50%">
        APOTECA
      </textPath>
    </text>
    {/* door: narrow fixed part, wide leaf */}
    <rect fill={INK} height="62" width="44" x="228" y="190" />
    <rect fill={INK} height="52" width="44" x="228" y="266" />
    <rect fill={INK} height="52" width="44" x="228" y="332" />
    <rect fill="#5d7568" height="52" width="44" x="228" y="398" />
    <rect fill={DARK} height="284" width="4" x="280" y="176" />
    <rect fill={INK} height="194" width="132" x="298" y="190" />
    <rect fill="#5d7568" height="52" width="132" x="298" y="398" />
    <rect fill="#fff" height="46" width="54" x="337" y="222" />
    <path d="M345 233h38M345 243h38M345 253h24" stroke={DARK} strokeWidth="4" />
    <rect fill="#fee013" height="24" width="32" x="348" y="280" />
    <path d="M290 322v34M290 330h20" stroke={INK} strokeLinecap="round" strokeWidth="6" />
    {/* the board above */}
    <rect fill="#fff" height="50" stroke={DARK} strokeWidth="4" width="236" x="212" y="4" />
    <text fill={DARK} fontSize="33" fontWeight="900" letterSpacing="3" textAnchor="middle" x="331.500" y="41">
      FARMACIE
    </text>
  </svg>
)
