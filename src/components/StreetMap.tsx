import { texts } from '@/content'
import { company } from '@/lib/data'
import type { Lang } from '@/lib/routes'

/** public/harta.svg is drawn from OpenStreetMap data; only the labels are written here. */
export const StreetMap = ({ lang }: { lang: Lang }) => {
  const { ui } = texts[lang]
  const l = ui.mapLabels
  return (
    <figure className="map">
      <svg viewBox="0 0 545 720" role="img" aria-label={ui.mapAlt}>
        <image href="/harta.svg" y="-180" width="545" height="900" />
        <g className="map-pin">
          <path d="M249 319 300 288h150v62H300z" />
          <image href="/logo.svg" x="312" y="299" width="126" height="40" />
        </g>
        <g className="map-text">
          <text x="268" y="50">↑ {l.north}</text>
          <text x="400" y="700" textAnchor="end">↓ {l.south}</text>
          <text transform="translate(212 300) rotate(-90)" textAnchor="middle" className="map-street">{l.street}</text>
          <text x="20" y="560" className="map-minor">← {l.centre}</text>
          <text x="478" y="520" textAnchor="end" className="map-minor">{l.station}</text>
          <text transform="translate(424 240) rotate(80)" className="map-river">Olt</text>
        </g>
      </svg>
      <figcaption>
        <a href={company.map}>{ui.map}<span aria-hidden="true">{'\u00a0↗'}</span><span className="sr"> ({ui.menu.external})</span></a>
        <small>{ui.mapCredit}</small>
      </figcaption>
    </figure>
  )
}
