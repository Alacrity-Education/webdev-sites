import { counties, type Town } from '@content/coverage'

const place = (t: Town) =>
  t.at === 'left' ? { x: t.x - (t.branch ? 18 : 13), y: t.y + 7, textAnchor: 'end' as const }
  : t.at === 'above' ? { x: t.x + (t.dx ?? 0), y: t.y - 14, textAnchor: 'middle' as const }
  : t.at === 'below' ? { x: t.x + (t.dx ?? 0), y: t.y + 30, textAnchor: 'middle' as const }
  : { x: t.x + (t.branch ? 18 : 13), y: t.y + 7, textAnchor: 'start' as const }

/** The official coverage map, redrawn. The towns are listed as text on /acoperire. */
export const CoverageMap = ({ className = '' }: { className?: string }) => (
  <figure className={`map ${className}`}>
    <svg viewBox="-4 -4 1008 698" role="img" aria-label="Harta ariei de acoperire: 15 județe din Transilvania și din vest, cu 23 de localități marcate">
      <use href="/brand/judete.svg#judete" className="map-land" />
      {counties.flatMap((c) => c.towns).map((t) => (
        <g key={t.name} className={`${t.big ? '' : 'map-small'} ${t.branch ? 'map-branch' : ''} ${t.at === 'below' ? 'map-below' : ''}`}>
          <circle cx={t.x} cy={t.y} r={t.branch ? 9 : 5.5} />
          <text {...place(t)}>{t.lines ? t.lines.map((l, i) => <tspan key={l} x={place(t).x} dy={i ? 21 : 0}>{l}</tspan>) : t.name}</text>
        </g>
      ))}
    </svg>
    <figcaption>
      <span className="key" aria-hidden="true" /> Punctele Transilvania Post din <span className="nowrap">Cluj-Napoca</span> și Timișoara.{' '}
      Date de hartă © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
    </figcaption>
  </figure>
)
