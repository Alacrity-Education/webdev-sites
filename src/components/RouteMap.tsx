/**
 * Map of Europe (public/brand/harta.svg, Natural Earth data, viewBox 1280 x 640) with the line
 * Cervignano del Friuli - Oradea, drawn like the white curve of the logo: wide at one end, thin at the other.
 */
export const RouteMap = () => (
  <div className="map" role="img" aria-label="Hartă a Europei cu linia dintre Cervignano del Friuli, în nordul Italiei, și Oradea">
    <div className="map-in" aria-hidden="true">
      <img src="/brand/harta.svg" width={1280} height={640} alt="" />
      <svg viewBox="0 0 1280 640">
        <path fill="#fff" d="M656.6 301.6 C716 247 808 226 894.6 252.9 L893.4 254.7 C812 233.5 726 257 659.6 307.8 Z" />
        <circle cx="658.1" cy="304.7" r="5" fill="#fff" />
        <circle cx="894" cy="253.8" r="5" fill="#fff" />
      </svg>
      <span className="pin pin-a">Cervignano del Friuli</span>
      <span className="pin pin-b">Oradea</span>
    </div>
  </div>
)
