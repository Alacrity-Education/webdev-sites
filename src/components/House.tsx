import React from 'react'

/** Drawing of the home page: the arc of the logo as a roof and, under it, what the company sells and installs.
 *  Red pipes carry hot water, grey ones bring it back. The labels are links, placed over the drawing in globals.css. */
const LABELS = [
  { key: 'solid', label: 'Cazane pe combustibil solid', href: '/produse/cazane-combustibil-solid' },
  { key: 'gaz', label: 'Centrale termice pe gaz', href: '/produse/centrale-termice-pe-gaz' },
  { key: 'radiatoare', label: 'Radiatoare', href: '/produse#radiatoare' },
  { key: 'tevi', label: 'Țevi și fitinguri', href: '/produse#tevi-si-fitinguri' },
  { key: 'solare', label: 'Panouri solare', href: '/produse/panouri-solare' },
  { key: 'pompe', label: 'Pompe de căldură', href: '/produse/pompe-de-caldura' },
  { key: 'pardoseala', label: 'Încălzire prin pardoseală', href: '/produse/incalzire-prin-pardoseala' },
]

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

export const House: React.FC = () => (
  <div className="house">
    <svg aria-hidden="true" viewBox="0 -20 1216 720">
      {/* Ground and floor; they run past the drawing to both edges of the screen. */}
      <rect className="h-ground" height="600" width="6000" x="-2400" y="580" />
      <rect className="h-slab" height="28" width="1104" y="580" />
      {/* Outer wall and roof */}
      <rect className="h-ink" height="446" width="14" x="1090" y="138" />
      <path className="h-red" d="M0 190A1068 1068 0 0 1 1216 190L1183 192A1090 1090 0 0 0 33 192Z" />

      {/* Pipes: flow */}
      <g className="h-pipe h-hot">
        <path d="M1000 100V424H1030" />
        <path d="M782 396V452H712V540H722" />
        <path d="M782 452H917V474" />
        <path d="M690 500H700V452H712" />
        <path d="M1130 520H1056" />
      </g>
      {/* Pipes: return */}
      <g className="h-pipe h-cold">
        <path d="M978 92V540H1030" />
        <path d="M818 396V470H862V540H846" />
        <path d="M1130 552H1056" />
        <path d="M862 540V580" />
        <path d="M1146 576V640a16 16 0 0 0 32 0V576" />
      </g>

      {/* Solar collector, on the roof */}
      <g transform="translate(608 1068) rotate(21) translate(0 -1068)">
        <path className="h-ink" d="M-62 4V-14H-54V4ZM54 4V-14H62V4Z" />
        <rect className="h-ink" height="50" rx="3" width="164" x="-82" y="-60" />
        {range(9).map((i) => (
          <rect className="h-tube" height="38" key={i} rx="3" width="10" x={-75 + i * 17.5} y="-54" />
        ))}
      </g>

      {/* Solid fuel boiler and its flue */}
      <path className="h-steel" d="M612 25h16v421h-16z" />
      <rect className="h-ink" height="140" rx="5" width="92" x="604" y="440" />
      <rect className="h-steel" height="12" rx="3" width="48" x="626" y="450" />
      <rect className="h-door" height="40" rx="3" width="72" x="614" y="472" />
      <rect className="h-door" height="48" rx="3" width="72" x="614" y="522" />
      <path className="h-red" d="M650 528c3 11 17 15 17 26a17 14 0 0 1-34 0c0-7 5-9 6-15 5 1 6 4 7 6 4-4 5-10 4-17z" />

      {/* Gas boiler */}
      <rect className="h-steel" height="26" width="16" x="792" y="232" />
      <rect className="h-white" height="146" rx="6" width="100" x="750" y="254" />
      <rect className="h-ink" height="24" rx="3" width="80" x="760" y="364" />
      <circle className="h-red" cx="774" cy="376" r="5" />
      <rect className="h-white" height="6" width="34" x="796" y="373" />

      {/* Radiator */}
      {range(8).map((i) => (
        <rect className="h-white" height="66" key={i} rx="5" width="13" x={722 + i * 15.6} y="494" />
      ))}
      <path className="h-white" d="M722 504h122v7H722zM722 542h122v7H722z" />

      {/* Tap and basin */}
      <path className="h-tap" d="M917 488V462h30v14" />
      <path className="h-white" d="M894 488h72c0 26-14 38-36 38s-36-12-36-38z" />
      <path className="h-white" d="M922 524h16v56h-16z" />

      {/* Water tank with the solar coil */}
      <rect className="h-white" height="172" rx="24" width="66" x="1020" y="400" />
      <path className="h-steel" d="M1030 570h8v10h-8zM1068 570h8v10h-8z" />
      <path className="h-coil" d="M1030 424h40l-34 14h38l-38 14h38l-38 14h38" />
      <path className="h-coil h-coil-cold" d="M1074 494l-38 14h38l-38 14h38l-34 18h-10" />

      {/* Heat pump outside */}
      <rect className="h-white" height="96" rx="6" width="76" x="1130" y="484" />
      <rect className="h-ink" height="18" rx="3" width="36" x="1150" y="500" />
      <path className="h-steel" d="M1142 536h52v5h-52zM1142 548h52v5h-52zM1142 560h52v5h-52z" />

      {/* Heating loop in the floor */}
      {range(17).map((i) => (
        <circle className={i % 2 ? 'h-loop-cold' : 'h-loop'} cx={720 + i * 21} cy="594" key={i} r="6" />
      ))}
    </svg>
    <ul className="house-labels">
      {LABELS.map((l) => (
        <li className={`at-${l.key}`} key={l.key}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  </div>
)
