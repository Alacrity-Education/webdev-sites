import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Address, phone and e-mail on the colours of the company's shop sign. */
const Fascia = () => (
  <div className="fascia">
    <ul className="wrap">
      <li>
        <a href="tel:+40237224035">0237 224 035</a>
      </li>
      <li>{joined('Bulevardul Unirii nr. 69, bl. 71, Focșani')}</li>
      <li>
        <a href="mailto:topgaz2002@yahoo.com">topgaz2002@yahoo.com</a>
      </li>
    </ul>
  </div>
)

/** First screen. Home: title and photo over the sign band. Other pages: the title stands on the band itself. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  )
  return hero.home ? (
    <section className="hero-home">
      <div className="wrap hero-grid">
        {text}
        {hero.photo && <Picture media={hero.photo} priority />}
      </div>
      <Fascia />
    </section>
  ) : (
    <section className="hero-page fascia">
      <div className="wrap">{text}</div>
    </section>
  )
}
