import React from 'react'

/**
 * A light signal on a mast, redrawn as vectors from the drawing on the company's website:
 * side view on the left, front view on the right, in the drawing's own coordinates (336 x 806).
 * The part names come from the annex to certificate OT 176/2010.
 */
const Indicator: React.FC<{ y: number }> = ({ y }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M58.5 57v9M64.5 57v9M92.5 65.5H53.5v9l39 2.500" />
    <path className="sd-sheet" d="M47 10h28.500v47.500H40L32.500 48 24 16z" />
    <path d="M73 10v47.500" />
    <path className="sd-heavy" d="M47 5v55.500" />
  </g>
)

const Lamp: React.FC<{ y: number }> = ({ y }) => (
  <g transform={`translate(0 ${y})`}>
    <path className="sd-sheet" d="M59.500-10 26.500-1.500 27.500 4.500 47 9 59.500 10z" />
    <path className="sd-sheet" d="M62.500-10h10v20h-10zM67.500-12.500h2v24.500h-2z" />
  </g>
)

const Lens: React.FC<{ y: number }> = ({ y }) => (
  <g transform={`translate(284.500 ${y})`}>
    <circle className="sd-lens" r="9" />
    <path d="M-8 4Q0-4.500 8 4" />
  </g>
)

const RUNGS = [343, 411, 445, 479, 508, 542, 576, 610, 644]

export const SignalDrawing: React.FC = () => (
  <svg
    aria-label="Desen tehnic: semnal luminos pe catarg, văzut din lateral și din față"
    className="signal-drawing"
    role="img"
    viewBox="-172 0 640 800"
  >
    {/* Side view */}
    <path d="M93 96.500h29q5 .500 5.500 6.500L179.500 787M93 100.500h27q3 .500 3.500 4L175.500 787M120 787.500h60v4h-60z" />
    <path className="sd-sheet" d="M92.500 54.500h13V778h-13z" />
    <path d="M92.500 56.500h13M92.500 88.500h13M92.500 193.500h13M92.500 280.500h13M92.500 350.500h13M92.500 392.500h13M92.500 442.500h60.500v4H92.500M92.500 736.500h13M98.500 736.500V778M100.500 736.500V778M106 736.500q7 6 8.500 33.500v8" />
    {[60.5, 176.5, 258.5, 333.5, 373.5].map((y) => (
      <circle cx="99" cy={y} key={y} r="1.200" />
    ))}
    <Indicator y={0} />
    <Indicator y={203} />
    <Indicator y={274} />
    <path d="M59.500 88.500l33-2M62.500 188.500v-97h30M62.500 188.500h30M59.500 191.500l33 2M59.500 392.500h33M62.500 366v24l30-1.500" />
    {[111.5, 140.5, 169.5, 376.5].map((y) => (
      <Lamp key={y} y={y} />
    ))}
    <path className="sd-heavy" d="M59.500 80.500v118M59.500 360.500v32" />
    <path d="M89 410.500h16.500M89 473.500h16.500M87.500 506.500h18M87.500 653.500h18" />
    <path className="sd-heavy" d="M89 402.500v77M87.500 489.500v174" />
    <path className="sd-sheet" d="M71 673.500h21.500v96.500H71z" />
    <path d="M73.500 673.500V770M80 770v8" />
    <path className="sd-solid" d="M75 778h43.500l4 22H71z" />

    {/* Front view */}
    <path d="M269.500 198V673M272.500 198V673M296.500 198V673M299.500 198V673" />
    {RUNGS.map((y) => (
      <path d={`M269.500 ${y}h30v3h-30z`} key={y} />
    ))}
    <path className="sd-sheet" d="M277.500 57h13V778h-13z" />
    <path className="sd-sheet" d="M274.500 72h19v4.500h-19zM274.500 275h19v4.500h-19zM274.500 346h19v4.500h-19z" />
    {['M260.500 5h47v55.500h-47z', 'M260.500 208h47v55.500h-47z', 'M234.500 279h47v55.500h-47z', 'M287.500 279h47v55.500h-47z'].map((d) => (
      <path className="sd-solid" d={d} key={d} />
    ))}
    {['M264 10h40v46h-40z', 'M264 213h40v46h-40z', 'M238 284h40v46h-40z', 'M291 284h40v46h-40z'].map((d) => (
      <path className="sd-sheet" d={d} key={d} />
    ))}
    <path className="sd-solid" d="M264.500 80.500h39.500l9.500 9.500v99l-9.500 9.500h-39.500l-9.500-9.500V90z" />
    <circle className="sd-solid" cx="284.500" cy="376.500" r="17" />
    {[110.5, 139.5, 168.5, 376.5].map((y) => (
      <Lens key={y} y={y} />
    ))}
    <path className="sd-sheet" d="M277 402.500h15v77h-15zM274.500 489.500h19.500v174h-19.500z" />
    <path className="sd-sheet" d="M264.500 673.500h39v96.500h-39z" />
    <circle cx="270" cy="722" r="2" />
    <path className="sd-solid" d="M263 778h43l4 22h-51z" />

    {/* Part names */}
    <g className="sd-labels">
      <path d="M14 140.500h26M14 610h85M14 780h66M313.500 180h22M200 560h-37" />
      <circle cx="40" cy="140.500" r="3" />
      <circle cx="99" cy="610" r="3" />
      
      <circle cx="163" cy="560" r="3" />
      <text textAnchor="end" x="6" y="137">
        unități
        <tspan x="6" dy="21">
          luminoase
        </tspan>
      </text>
      <text textAnchor="end" x="6" y="616">
        catarg
      </text>
      <text textAnchor="end" x="6" y="786">
        suport catarg
      </text>
      <text x="204" y="566">
        scară
      </text>
      <text x="342" y="176">
        panou
        <tspan x="342" dy="21">
          unități
        </tspan>
      </text>
    </g>
  </svg>
)
