/** Where the company drives: outlines in public/harta.svg, drawn from Natural Earth (public domain). */
const place = (id: string) => <use href={`/harta.svg#${id}`} className={`m-${id}`} />

export const Coverage = () => (
  <figure className="coverage">
    <svg viewBox="300 290 1180 860" role="img" aria-label="Harta zonelor de transport: România și toată Europa, iar la cerere Uzbekistan, Iran și Irak">
      {place('lume')}
      {place('europa')}
      {place('romania')}
      {place('irak')}
      {place('iran')}
      {place('uzbekistan')}
      <g aria-hidden="true">
        <text x="795" y="614" className="m-off">România</text>
        <text x="985" y="1000" className="m-off m-end">Irak</text>
        <text x="1205" y="950" className="m-on">Iran</text>
        <text x="1318" y="672" className="m-off">Uzbekistan</text>
      </g>
    </svg>
    <figcaption>
      <span className="k-ro">România</span>
      <span className="k-eu">Europa</span>
      <span className="k-ask">La cerere</span>
    </figcaption>
  </figure>
)
