import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Blank } from './Blank'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. The home page shows the drawn sheet; the others a flat bar, with the machine on a white plate. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean; slug?: string }> = ({ hero, home, slug }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}${hero.image ? ' hero-pictured' : ''}${hero.image && hero.image.width < 300 ? ' hero-small' : ''}`}>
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
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {home && <Blank />}
      {hero.image && (
        <div className="plate">
          <Picture media={hero.image} priority />
        </div>
      )}
    </div>
    {hero.tabs && (
      <div className="wrap">
        <nav aria-label={hero.tabs.label} className="tabs">
          <ul>
            {hero.tabs.items.map((t) => (
              <li key={t.href}>
                <a aria-current={t.href === `/${slug}` ? 'page' : undefined} href={t.href}>
                  {joined(t.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    )}
  </section>
)
