import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Hall } from './Hall'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. The home page shows the whole hall; the others a flat bar with their part of it or their product. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean; children?: React.ReactNode }> = ({ hero, home, children }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}${hero.image || hero.view ? ' hero-pictured' : ''}`}>
    <div className="wrap hero-grid">
      <div className="hero-text">
        {hero.crumbs && (
          <nav aria-label="Sunteți în" className="crumbs">
            <ol>
              {hero.crumbs.map((c) => (
                <li key={c.href}>
                  <A href={c.href}>{c.label}</A>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1>{joined(hero.title)}</h1>
        <div className="hero-more">
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      {home && <Hall />}
      {hero.view && <Hall className="hero-art" view={hero.view} />}
      {hero.image && <Picture className="hero-art" media={hero.image} priority sizes="(min-width: 56rem) 30rem, 92vw" />}
    </div>
    {children}
  </section>
)
