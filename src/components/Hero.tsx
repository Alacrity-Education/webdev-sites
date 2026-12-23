import React from 'react'
import type { Enclosures as Data, Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The heights published for the enclosures, drawn to scale. Each one is the company's own mark:
 *  a yellow box in a black frame, with a red handle that crosses the frame. */
const Enclosures: React.FC<{ data: Data }> = ({ data }) => {
  const max = Math.max(...data.groups.flatMap((g) => g.heights))
  return (
    <figure className="enclosures">
      <div aria-label={data.alt} className="enc-row" role="img">
        {data.groups.map((g) => (
          <div className="enc-group" key={g.label} style={{ flexGrow: g.heights.length }}>
            <div className="enc-boxes">
              {g.heights.map((h) => (
                <div className="enc" key={h}>
                  <div className="enc-box" style={{ '--part': +(h / max).toFixed(4) } as React.CSSProperties} />
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <strong>{g.label}</strong>
          </div>
        ))}
      </div>
      <figcaption>{joined(data.note)}</figcaption>
    </figure>
  )
}

/** First screen of every page. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.enclosures ? 'hero-home' : 'hero-plain'}`}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.enclosures && <Enclosures data={hero.enclosures} />}
    </div>
  </section>
)
