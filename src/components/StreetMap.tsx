import React from 'react'

/** Streets around the building, from OpenStreetMap data: public/harta-strazi.svg, 2 units per metre. */
const NAMES: [string, number, number, number][] = [
  ['Strada Maria Rosetti', 1040, 313, 0],
  ['Strada C. A. Rosetti', 535, 455, -26],
  ['Strada Jean Louis Calderon', 474, 748, 78],
  ['Strada Vasile Lascăr', 1186, 503, -67],
  ['Strada Ion Luca Caragiale', 573, 305, 60],
  ['Strada Sfântul Spiridon', 858, 478, 90],
  ['Strada Thomas Masaryk', 858, 607, 0],
  ['Strada Nicolae Filipescu', 55, 760, 80],
  ['Strada Tudor Arghezi', 122, 676, 75],
  ['Strada Schitul Dârvari', 893, 210, -80],
  ['Strada Batiștei', 985, 852, -14],
  ['Strada Icoanei', 700, 111, -20],
  ['Strada Alexandru Donici', 1210, 188, 49],
  ['Strada Dionisie Lupu', 40, 350, 76],
]
export const StreetMap: React.FC<{ label: string }> = ({ label }) => (
  <figure className="map">
    <div>
      <svg aria-label={label} role="img" viewBox="0 0 1500 900">
        <use href="/harta-strazi.svg#strazi" />
        <g className="map-names">
          {NAMES.map(([name, x, y, turn]) => (
            <text key={name} transform={`translate(${x} ${y}) rotate(${turn})`} y="5">
              {name}
            </text>
          ))}
        </g>
        <g className="map-pin">
          <path d="M742 440 726 412H590v-52h304v52H758z" />
          <text x="742" y="393">
            Maria Rosetti Tower
          </text>
        </g>
      </svg>
    </div>
    <figcaption>
      © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
    </figcaption>
  </figure>
)
