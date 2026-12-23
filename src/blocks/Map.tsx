import React from 'react'
import { A } from '@/components/Md'

const PIN = 'https://www.openstreetmap.org/?mlat=44.426582&mlon=26.189060#map=17/44.426582/26.189060'

/** Map drawn from OpenStreetMap. The labels are HTML, so they keep their size on phones. */
export const Map: React.FC = () => (
  <figure className="map">
    <div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Hartă: tipografia este în incinta Faur, la est de poarta 4 din Bulevardul 1 Decembrie 1918"
        height={593}
        loading="lazy"
        src="/harta-poarta-4.svg"
        width={1000}
      />
      <span aria-hidden="true" className="map-label map-gate" style={{ left: '21.5%', top: '43%' }}>
        Poarta 4
      </span>
      <span aria-hidden="true" className="map-label map-street" style={{ left: '13.5%', top: '76%' }}>
        Bd. 1 Decembrie 1918
      </span>
      <span aria-hidden="true" className="map-label map-here" style={{ left: '72.1%', top: '51.6%' }}>
        Livco Design
      </span>
    </div>
    <figcaption>
      <A href={PIN}>Deschide locul pe hartă</A>
      <br />
      Date de hartă: <A href="https://www.openstreetmap.org/copyright">© contribuitorii OpenStreetMap</A>
    </figcaption>
  </figure>
)
