import React from 'react'

/** Our own drawing after figure 1 of the technical approval the company publishes: the leaf seen from the front,
 *  with one face partly removed. */
const PARTS: [text: string, line: string, x: number, y: number][] = [
  ['ramă din lemn masiv stratificat', 'M74 690H232', 40, 690],
  ['interior tip fagure, din hârtie', 'M74 560H330', 40, 560],
  ['față din MDF de 8 mm', 'M74 170H300', 40, 170],
  ['broască', 'M74 400H218', 40, 400],
  ['balamale', 'M626 130H506M626 130V400H506M626 400V670H506', 660, 400],
]

export const InteriorCutaway: React.FC = () => (
  <figure className="inner-cut">
    <svg aria-label="Ușă de interior văzută din față, cu o parte din fața de MDF îndepărtată: se văd rama de lemn și miezul tip fagure" role="img" viewBox="0 0 700 800">
      <defs>
        <pattern height="41.57" id="fagure" patternUnits="userSpaceOnUse" width="24">
          <path d="M12 0V6.93L0 13.86V27.71L12 34.64V41.57M12 34.64L24 27.71V13.86L12 6.93" />
        </pattern>
      </defs>
      <rect className="ic-wood" height="720" width="300" x="205" y="40" />
      <path className="ic-joint" d="M250 40V760M460 40V760M250 85H460M250 715H460" />
      <rect className="ic-core" height="630" width="210" x="250" y="85" />
      <rect fill="url(#fagure)" height="630" width="210" x="250" y="85" />
      <path className="ic-face" d="M205 40H505V600L430 560L365 490L300 505L255 470L205 480Z" />
      <path className="ic-groove" d="M245 90H465M245 90V440" />
      <rect className="ic-lock" height="70" width="16" x="203" y="365" />
      <path className="ic-handle" d="M232 392H288" />
      <circle className="ic-key" cx="236" cy="425" r="8" />
      {[110, 380, 650].map((y) => (
        <rect className="ic-lock" height="44" key={y} width="12" x="499" y={y} />
      ))}
      {PARTS.map(([text, line, x, y], i) => (
        <g className="ic-part" key={text}>
          <path className="cut-line" d={line} />
          <circle cx={x} cy={y} r="33" />
          <text x={x} y={y + 13}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
    <figcaption className="legend">
      <ol>
        {PARTS.map(([text], i) => (
          <li key={i}>{text}</li>
        ))}
      </ol>
    </figcaption>
  </figure>
)
