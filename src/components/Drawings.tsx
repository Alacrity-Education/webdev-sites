/** The largest piece the workshop can take, to scale: 2500 × 1300 × 300 mm (5 mm to a unit, depth at half scale). */
export const Plate = () => (
  <svg className="plate" viewBox="14 40 690 222" role="img" aria-label="Desen la scară: placă de 2500 pe 1300 de milimetri, cu grosimea de 300 de milimetri">
    <path d="M20 146L112 54H612L520 146Z" fill="#fff" />
    <path d="M20 146H520V206H20Z" fill="#d8d8d6" />
    <path d="M520 146L612 54V114L520 206Z" fill="#fda600" />
    <path d="M20 146L112 54H612V114L520 206H20ZM20 146H520V206M520 146L612 54" fill="none" stroke="#3c3c3c" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M20 218v12m0-6H520m0-6v12M532 212l8 8m-4-4L628 124m-4-4l8 8M620 54h12m-6 0V114m-6 0h12" fill="none" stroke="#3c3c3c" strokeWidth="1.5" />
    <text x="270" y="254" textAnchor="middle">2500 mm</text>
    <text x="592" y="194">1300</text>
    <text x="640" y="92">300</text>
  </svg>
)

/** Streets around the workshop, simplified from the map on the company's website. */
export const StreetMap = () => (
  <svg className="map" viewBox="70 90 560 420" role="img" aria-label="Schiță: atelierul este pe Strada Basarabiei, imediat la est de sensul giratoriu cu Strada Craiovei">
    <rect x="70" y="90" width="560" height="420" fill="#ececea" />
    <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="13" d="M60 30L112 105L212 240M313 345L400 280L475 250Q560 205 566 130V60M60 510Q190 495 205 440T300 435Q400 425 500 385T640 400M400 340Q500 330 640 440" />
      <path strokeWidth="24" d="M170 0L200 130L228 255Q240 330 268 385Q290 430 290 560M60 245L105 300Q170 365 268 385L330 345Q400 312 480 290T640 312L760 360" />
      <circle cx="268" cy="385" r="16" strokeWidth="18" />
    </g>
    <circle cx="268" cy="385" r="8" fill="#ececea" />
    <g className="map-names">
      <text x="246" y="200">Str. Craiovei (DN65)</text>
      <text x="618" y="299" textAnchor="end">Str. Basarabiei</text>
      <text x="82" y="350">Str. V. Pârvan</text>
      <text x="548" y="150" textAnchor="end">Str. Gh. Doja</text>
    </g>
    <path d="M357 372L379 350L357 328L335 350Z" fill="#fda600" stroke="#2e2e2e" strokeWidth="4" />
    <text className="map-here" x="345" y="408">Marmoserv, nr. 10</text>
  </svg>
)
