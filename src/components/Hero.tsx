import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Photo } from './Photo'
import { Plan } from './Plan'

/** Top of a page. The front page has the plan of a house; a service has the picture of its main device. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.plan ? 'hero hero-home' : hero.image ? 'hero hero-photo' : 'hero'}>
    <div className="wrap">
      <div className="hero-text">
        {hero.up && (
          <p className="up">
            <A href={hero.up.href}>{joined(hero.up.label)}</A>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        {hero.offer && (
          <ul aria-label="Ce oferim" className="verbs">
            {hero.offer.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.plan && <Plan items={hero.plan} />}
      {hero.image && <Photo eager photo={hero.image} />}
    </div>
  </section>
)
