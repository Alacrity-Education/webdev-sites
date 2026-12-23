import React from 'react'
import { Md } from './Md'

/** The metal door cut open, from the drawing the company publishes with its fitting instructions
 *  (data/_editor/schita 1(2).jpg). The door is cut out of the scan; lines and numbers are redrawn here in the same places. */
const PARTS: [text: string, line: string, x: number, y: number][] = [
  ['vopsea ecologică, rezistentă la intemperii', 'M850 186H625', 880, 186],
  ['sonerie încorporată', 'M850 287H620', 880, 287],
  ['suprafață din tablă', 'M850 370H575', 880, 370],
  ['vizor (focalizare mare)', 'M850 471H556', 880, 471],
  ['toc metalic', 'M850 554H719', 880, 554],
  ['inserție din tablă de oțel', 'M70 135H495V204', 40, 135],
  ['sistem de închidere orizontal', 'M70 238H433', 40, 238],
  ['sistem de închidere vertical', 'M70 366H390', 40, 366],
  ['profil „tip U” din oțel', 'M70 496H465', 40, 496],
  ['sistem principal de închidere', 'M70 734H384', 40, 734],
  ['izolată fonic', 'M70 911H520', 40, 911],
  ['toc de oțel, suprafață de inox', 'M70 1196H306', 40, 1196],
  ['balamale din inox', 'M850 637H684', 880, 637],
]

export const Cutaway: React.FC<{ priority?: boolean }> = ({ priority }) => (
  <div className="cutaway">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt="Ușă metalică întredeschisă, secționată: se văd foile de tablă, profilul de oțel, izolația și cele trei blocuri ale sistemului de închidere"
      fetchPriority={priority ? 'high' : undefined}
      height={1350}
      sizes="(min-width: 60rem) 30rem, 90vw"
      src="/images/usa-metalica-in-sectiune.webp"
      srcSet="/images/usa-metalica-in-sectiune-560.webp 560w, /images/usa-metalica-in-sectiune.webp 920w"
      width={920}
    />
    <svg aria-hidden="true" viewBox="0 0 920 1350">
      {PARTS.map(([text, line, x, y], i) => (
        <g key={text}>
          <path className="cut-halo" d={line} />
          <path className="cut-line" d={line} />
          <circle cx={x} cy={y} r="33" />
          <text x={x} y={y + 13}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  </div>
)

export const CutawayLegend: React.FC<{ source?: string }> = ({ source }) => (
  <div className="legend">
    <h2>Ușa metalică, strat cu strat</h2>
    <ol>
      {PARTS.map(([text], i) => (
        <li key={i}>{text}</li>
      ))}
    </ol>
    {source && (
      <p className="note">
        <Md>{source}</Md>
      </p>
    )}
  </div>
)
