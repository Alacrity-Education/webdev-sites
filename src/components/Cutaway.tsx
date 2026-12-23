import React from 'react'
import { Md } from './Md'

/** Our own drawing of a metal door seen from the front, with part of the outer sheet removed. It shows the thirteen parts
 *  the company names in its fitting instructions; it is not one of its models. */
const PARTS: [text: string, line: string, x: number, y: number][] = [
  ['vopsea ecologică, rezistentă la intemperii', 'M850 230H590', 880, 230],
  ['sonerie încorporată', 'M850 340H634V396', 880, 340],
  ['suprafață din tablă', 'M850 450H494', 880, 450],
  ['vizor (focalizare mare)', 'M850 560H540V424', 880, 560],
  ['toc metalic', 'M850 120H698', 880, 120],
  ['inserție din tablă de oțel', 'M70 170H330', 40, 170],
  ['sistem de închidere orizontal', 'M70 300H252', 40, 300],
  ['sistem de închidere vertical', 'M70 430H302', 40, 430],
  ['profil „tip U” din oțel', 'M70 560H276', 40, 560],
  ['sistem principal de închidere', 'M70 700H270', 40, 700],
  ['izolată fonic', 'M70 860H370', 40, 860],
  ['toc de oțel, suprafață de inox', 'M70 1213H300', 40, 1213],
  ['balamale din inox', 'M850 960H690', 880, 960],
]

export const Cutaway: React.FC = () => (
  <div className="cutaway">
    <svg aria-label="Desen: ușă metalică văzută din față, cu o parte din tabla exterioară îndepărtată. Se văd profilele de oțel, izolația și sistemul de închidere." role="img" viewBox="0 0 920 1300">
      <defs>
        <clipPath id="mc-tabla">
          <path d="M446 120L494 250 466 380 512 470 478 640 536 780 494 930 556 1060 516 1198H658V120Z" />
        </clipPath>
      </defs>
      {/* frame, threshold */}
      <path className="mc-frame" d="M222 1200V80H698V1200H664V114H256V1200Z" />
      <rect className="mc-steel" height="26" width="476" x="222" y="1200" />
      {/* what is under the sheet */}
      <rect className="mc-steel" height="1078" width="396" x="262" y="120" />
      <rect className="mc-wool" height="988" width="306" x="326" y="165" />
      <path className="mc-wave" d="M350 240q24 -26 48 0t48 0 48 0M350 520q24 -26 48 0t48 0 48 0M350 800q24 -26 48 0t48 0 48 0M350 1000q24 -26 48 0t48 0 48 0 48 0 48 0" />
      <rect className="mc-steel" height="40" width="306" x="326" y="380" />
      <rect className="mc-steel" height="40" width="306" x="326" y="900" />
      <path className="mc-joint" d="M290 120V1198M326 165V1153" />
      {/* lock: main case, two smaller ones, rods up and down */}
      <path className="mc-rod" d="M308 130V640M308 770V1190" />
      <rect className="mc-lock" height="130" width="66" x="268" y="640" />
      <rect className="mc-lock" height="64" width="50" x="272" y="268" />
      <rect className="mc-lock" height="64" width="50" x="272" y="1000" />
      {[284, 304, 660, 688, 716, 744, 1016, 1036].map((y) => (
        <rect className="mc-bolt" height="11" key={y} width="26" x="244" y={y} />
      ))}
      {/* the sheet that is left, with its cut edge */}
      <path className="mc-edge" d="M430 120L478 250 450 380 496 470 462 640 520 780 478 930 540 1060 500 1198H658V120Z" />
      <path className="mc-face" d="M446 120L494 250 466 380 512 470 478 640 536 780 494 930 556 1060 516 1198H658V120Z" />
      <path className="mc-groove" clipPath="url(#mc-tabla)" d="M400 180H628V350H400M400 490H628V780H400M400 850H628V1130H400" />
      <circle className="mc-lock" cx="540" cy="410" r="14" />
      <circle className="mc-bolt" cx="540" cy="410" r="6" />
      <rect className="mc-lock" height="44" rx="6" width="24" x="622" y="396" />
      <circle className="mc-bolt" cx="634" cy="418" r="6" />
      {[190, 560, 930, 1090].map((y) => (
        <rect className="mc-lock" height="60" key={y} width="16" x="653" y={y} />
      ))}
      <g aria-hidden="true">
        {PARTS.map(([text, line, x, y], i) => (
          <g key={text}>
            <path className="cut-halo" d={line} />
            <path className="cut-line" d={line} />
            <circle className="mc-num" cx={x} cy={y} r="33" />
            <text x={x} y={y + 13}>
              {i + 1}
            </text>
          </g>
        ))}
      </g>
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
