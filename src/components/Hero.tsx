import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Figure } from './Figure'
import { Buttons, joined } from './Md'

/** The front page opens with a photo of the milling; every other page with a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.photo ? 'hero' : 'page-head'}>
    <div className="wrap">
      {hero.photo && <Figure caption={false} eager photo={hero.photo} />}
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
        {hero.jump && (
          <nav aria-label="Pe această pagină" className="jump">
            {hero.jump.map((j) => (
              <a href={j.href} key={j.href}>
                {j.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </div>
  </section>
)
