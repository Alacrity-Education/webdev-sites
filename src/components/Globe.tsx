/** The globe of the logo, turned so that both ends of "De la București la Shanghai" are in view. */
const ARC = 'M261.5 329.8L270.7 326.8L280.3 323.9L290.4 321.1L300.8 318.5L311.6 316L322.9 313.7L334.6 311.5L346.6 309.5L359.1 307.7L371.9 306.1L385 304.6L398.5 303.4L412.3 302.5L426.3 301.7L440.6 301.2L455.2 301L469.9 301L484.8 301.2L499.8 301.7L514.9 302.4L530.1 303.4L545.2 304.7L560.4 306.2L575.4 308L590.4 310L605.3 312.2L620 314.7L634.4 317.4L648.7 320.4L662.7 323.5L676.3 326.8L689.7 330.4L702.6 334.1L715.2 338L727.4 342L739.2 346.2L750.5 350.5L761.4 354.9L771.7 359.4L781.7 364L791.1 368.7L800 373.5L808.5 378.3L816.4 383.2L823.9 388L830.9 392.9L837.5 397.8L843.6 402.7'

export const Globe = () => (
  <div className="globe" role="img" aria-label="Glob pământesc cu o linie de la București la Shanghai">
    <img src="/brand/glob.svg" width={1000} height={1000} alt="" />
    <svg viewBox="0 0 1000 1000" aria-hidden="true">
      <path className="arc" d={ARC} pathLength={1} />
      <circle cx="261.5" cy="329.8" r="9" />
      <circle cx="843.6" cy="402.7" r="9" />
    </svg>
    <span className="city city-a" aria-hidden="true">București</span>
    <span className="city city-b" aria-hidden="true">Shanghai</span>
  </div>
)
