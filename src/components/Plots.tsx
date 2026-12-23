import Link from 'next/link'
import React from 'react'
import { COUNTIES, getPlots, plotUrl } from '@/data/site'
import { num, T } from '@/site/strings'
import type { County, Lang, Plot } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'

const BIG = 200000 // m², the largest plot: its square fills the box
/** The logo's red square, as large as the plot next to the others. */
const Square: React.FC<{ area: number }> = ({ area }) => (
  <span aria-hidden="true" className="square">
    <span style={{ width: `${(Math.sqrt(area / BIG) * 100).toFixed(1)}%` }} />
  </span>
)

/** Every plot on offer as one line, industrial first. */
export const PlotList = async ({ lang = 'ro' }: { lang?: Lang }) => {
  const plots = await getPlots()
  const t = T[lang]
  return (
    <>
      {(['industrial', 'residential'] as const).map((kind) => (
        <div className="plot-group" key={kind}>
          <h3>{t[kind]}</h3>
          <ul className="plots">
            {plots
              .filter((p) => p.kind === kind)
              .sort((a, b) => b.area - a.area)
              .map((p) => (
                <li className="plot" key={p.id}>
                  <Square area={p.area} />
                  <p className="plot-name">
                    <Link href={plotUrl(p)}>{joined(p.name)}</Link>
                    <span>
                      {t.county} {p.county}
                    </span>
                  </p>
                  <p className="plot-use">{lang === 'es' ? p.useEs : p.use}</p>
                  <p className="plot-area">{num(p.area)}&nbsp;m²</p>
                  {p.price ? (
                    <p className="plot-price">
                      {num(p.price)}&nbsp;€/m²
                      <span>
                        {t.total} {num(Math.round(p.price * p.area * 100) / 100)}&nbsp;€
                      </span>
                    </p>
                  ) : (
                    <p className="plot-price">{t.ask}</p>
                  )}
                </li>
              ))}
          </ul>
        </div>
      ))}
      <p className="source">{t.scale}</p>
    </>
  )
}

/** The plots with a photo, under their counties. */
export const PlotCards = async () => {
  const plots = await getPlots()
  return COUNTIES.map((c) => (
    <section className="county" id={c.toLowerCase()} key={c}>
      <h2>Județul {c}</h2>
      <ul className="cards">
        {plots
          .filter((p) => p.county === c)
          .map((p) => (
            <PlotCard key={p.id} plot={p} />
          ))}
      </ul>
    </section>
  ))
}

const PlotCard: React.FC<{ plot: Plot }> = ({ plot: p }) => (
  <li className="card">
    <Picture media={p.photos[0]!} />
    <div className="card-text">
      <h3>
        <Link href={plotUrl(p)}>{joined(p.name)}</Link>
      </h3>
      <p>{joined(p.short)}</p>
      <dl className="card-facts">
        <div>
          <dt>Destinație</dt>
          <dd>{p.use}</dd>
        </div>
        <div>
          <dt>Suprafață</dt>
          <dd>{num(p.area)}&nbsp;m²</dd>
        </div>
        <div>
          <dt>Preț</dt>
          <dd>{p.price ? <>{num(p.price)}&nbsp;€/m²</> : 'la telefon'}</dd>
        </div>
      </dl>
    </div>
  </li>
)

/** Where each county's name stands on public/harta.svg (640 × 454), and how far to its left the count is. */
const AT: Record<County, [number, number, number]> = { Cluj: [230, 146, 8], Bihor: [133, 130, 3], Arad: [105, 191, 0], Ilfov: [446, 366, 0] }

/** The company's county map: each red county leads to its plots. */
export const CountyMap = async ({ lang = 'ro' }: { lang?: Lang }) => {
  const plots = await getPlots()
  const t = T[lang]
  return (
    <figure className="map">
      <svg aria-label={t.map} role="group" viewBox="0 0 640 454">
        <use className="map-rest" href="/harta.svg#rest" />
        {COUNTIES.map((c) => {
          const n = t.plots(plots.filter((p) => p.county === c).length)
          const [x, y, left] = AT[c]
          return (
            <a aria-label={`${c}: ${n}`} className={c === 'Ilfov' ? 'map-county map-out' : 'map-county'} href={lang === 'es' ? '#terrenos' : `/terenuri#${c.toLowerCase()}`} key={c}>
              <use href={`/harta.svg#${c.toLowerCase()}`} />
              {c === 'Ilfov' && <path className="map-lead" d="M412 366L440 366" />}
              <text x={x} y={y}>
                {c}
              </text>
              <text className="map-count" x={x - left} y={y + 19}>
                {n}
              </text>
            </a>
          )
        })}
      </svg>
      <figcaption>{lang === 'es' ? 'Contornos' : 'Contururi'}: geoBoundaries, World Bank (CC BY 4.0)</figcaption>
    </figure>
  )
}
