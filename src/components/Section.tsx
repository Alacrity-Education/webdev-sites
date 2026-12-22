import React from 'react'

/** Drawing for the first screen: the main pipe in the street, the branch and the installation of a house. */
export const Section = () => (
  <svg
    aria-label="Desen: conducta din stradă, branșamentul și instalația de utilizare dintr-o casă"
    className="section"
    role="img"
    viewBox="0 0 640 576"
  >
    {/* ground and main pipe run on past both edges of the screen */}
    <rect className="orange" height="600" width="8000" x="-4000" y="370" />
    <path className="black" d="M-4000 462H4000V506H-4000Z" />
    <path className="white" d="M-4000 474H4000V480H-4000Z" />
    <path className="black" d="M40 454H64V514H40ZM500 454H524V514H500Z" />

    {/* house */}
    <path className="wall" d="M236 370V160L428 44L620 160V370" />
    <path className="line" d="M-4000 370H4000" />

    {/* branch: from the main up to the meter, then into the house */}
    <path className="line thick" d="M150 462V236H350V262" />
    <path className="black" d="M124 446H176V470H124Z" />
    <circle className="dial" cx="150" cy="290" r="42" />
    <path className="arc" d="M129 311A30 30 0 1 1 171 311" />
    <path className="needle" d="M150 290L166 268" />
    <circle className="orange" cx="150" cy="290" r="6" />

    {/* boiler and radiator */}
    <rect className="box" height="78" rx="4" width="64" x="318" y="258" />
    <path className="orange" d="M350 276C362 290 368 298 368 308A18 18 0 0 1 332 308C332 300 338 296 342 288C345 292 347 292 348 290C350 286 350 282 350 276Z" />
    <path className="heat" d="M368 340V352H452" />
    <path className="heat" d="M452 268V356M480 268V356M508 268V356M536 268V356M564 268V356M452 274H564M452 350H564" />

    <text textAnchor="middle" x="428" y="146">
      <tspan x="428">Instalație</tspan>
      <tspan dy="1.15em" x="428">
        de utilizare
      </tspan>
    </text>
    <text x="180" y="430">
      Branșament
    </text>
    <text x="180" y="549">
      Rețea
    </text>
  </svg>
)
