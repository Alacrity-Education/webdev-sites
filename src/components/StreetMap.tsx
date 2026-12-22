import React from 'react'

/** Street names over public/harta-strazi.svg (1 unit = 1 m, the clinic in the middle). `minor` ones are left out on phones. */
const NAMES = [
  { name: 'Strada Cireșului', x: 284, y: 429, turn: -22 },
  { name: 'Strada Agricultori', x: 644, y: 170, turn: 82 },
  { name: 'Strada Delea Veche', x: 328, y: 584, turn: 46 },
  { name: 'Calea Călărașilor', x: 112, y: 666, turn: 12 },
  { name: 'Strada Țepeș Vodă', x: 226, y: 319, turn: -4 },
  { name: 'Strada Matei Voievod', x: 372, y: 85, turn: 13, minor: true },
  { name: 'Strada Popa Nan', x: 96, y: 520, turn: 82, minor: true },
  { name: 'Strada Orzari', x: 726, y: 534, turn: -18, minor: true },
]

export const StreetMap: React.FC<{ label: string }> = ({ label }) => (
  <figure className="map">
    <svg aria-label={label} role="img" viewBox="0 0 800 700">
      <use href="/harta-strazi.svg#strazi" />
      {NAMES.map((n) => (
        <text className={n.minor ? 'minor' : undefined} dominantBaseline="central" key={n.name} textAnchor="middle" transform={`translate(${n.x} ${n.y}) rotate(${n.turn})`}>
          {n.name}
        </text>
      ))}
      {/* the tip of the shield is at the clinic's point, 400 350 */}
      <image className="pin" height="104" href="/sigla-canivet.svg" width="86" x="357" y="247" />
    </svg>
    <figcaption>
      Date hartă: © contribuitorii <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
    </figcaption>
  </figure>
)
