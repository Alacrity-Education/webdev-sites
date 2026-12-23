import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The steel beam from the company's own front page, hung from the header. Its four bays carry the company's motto. */
const Beam: React.FC<{ label: string; words: string[] }> = ({ label, words }) => (
  <div className="wrap">
    <div className="rig">
      <ul aria-label={label} className="beam">
        {words.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </div>
  </div>
)

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero${hero.motto ? ' hero-home' : ''}`}>
    {hero.motto && <Beam {...hero.motto} />}
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
  </section>
)
