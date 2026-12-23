import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Draw } from './Draw'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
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

/** Names under the pipeline; `x` is the distance from the middle of the drawing, in its own units. */
const PARTS = [
  { label: 'Flanșe', href: '/flanse', x: -500 },
  { label: 'Robineți', href: '/robineti-industriali', x: 0 },
  { label: 'Fitinguri', href: '/fitinguri', x: 400 },
]

/** First screen of the home page: the title, then a pipeline across the whole width. Its parts are links. */
export const HomeHero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="home">
    <div className="wrap">
      <Text hero={hero} />
    </div>
    <div className="line">
      <Draw drawing={{ file: 'conducta', alt: 'Desen: o conductă cu flanșe, un robinet cu roată de manevră, o ramificație și o curbă' }} eager height={490} width={3600} />
      <ul className="line-parts">
        {PARTS.map((p) => (
          <li key={p.href} style={{ '--x': p.x } as React.CSSProperties}>
            <A href={p.href}>{p.label}</A>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero wrap${hero.drawing ? ' hero-drawn' : ''}`}>
    <Text hero={hero} />
    {hero.drawing && <Draw drawing={hero.drawing} eager height={hero.drawing.file === 'robinet' ? 420 : 320} />}
  </section>
)
