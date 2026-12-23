import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** First screen. With a photo, its left edge has the slope of the long stroke in the company's logo. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.image ? 'hero' : 'page-head'}>
    {hero.image && (
      <div className="hero-photo">
        <Picture media={hero.image} priority />
      </div>
    )}
    <div className="wrap">
      <div className="hero-text">
        {hero.parent && (
          <p className="crumb">
            <Link href={hero.parent.href}>{hero.parent.label}</Link>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        {hero.note && <p className="hero-note">{joined(hero.note)}</p>}
        <Buttons actions={hero.actions} />
        {hero.jump && (
          <nav aria-label="Pe această pagină" className="jump">
            <ul>
              {hero.jump.map((j) => (
                <li key={j.href}>
                  <a href={j.href}>{j.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  </section>
)
