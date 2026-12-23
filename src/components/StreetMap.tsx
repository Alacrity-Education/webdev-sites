import { company } from '@/lib/data'

/** public/harta.svg is drawn from OpenStreetMap data; only the labels are written here. */
export const StreetMap = () => (
  <figure className="map">
    <svg viewBox="0 0 900 866" role="img" aria-label="Hartă: stația Media-Trans se află pe Drumul de Centură, între Strada Prelungirea Brăilei, la nord, și Strada Brăilei, la sud">
      <image href="/harta.svg" width="900" height="866" />
      <g className="map-text">
        <text transform="translate(306 330) rotate(-90)" textAnchor="middle">Drumul de Centură</text>
        <text transform="translate(640 34) rotate(-6)" textAnchor="middle">Str. Prelungirea Brăilei</text>
        <text transform="translate(610 660) rotate(-34)" textAnchor="middle">Str. Brăilei</text>
        <text transform="translate(108 400) rotate(-90)" textAnchor="middle" className="map-lake">Lacul Cătușa</text>
        <text x="690" y="252" className="map-minor">Micro 17</text>
      </g>
      <g className="map-pin">
        <circle cx="335" cy="474" r="17" />
        <path d="M352 474 384 440H640Q650 440 650 450V498Q650 508 640 508H384Z" />
        <text x="394" y="487">Media-Trans</text>
      </g>
    </svg>
    <figcaption>
      <a href={company.map}>Deschideți locul în Google Maps<span aria-hidden="true">{' ↗'}</span></a>
      <small>Hartă desenată după date © <a href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</a></small>
    </figcaption>
  </figure>
)
