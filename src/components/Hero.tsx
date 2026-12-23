import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen of every page. On the home page a row of real coffins stands under it, edge to edge. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.wall ? 'hero hero-home' : 'hero'}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
        {hero.jump && (
          <ul className="jump">
            {hero.jump.map((j) => (
              <li key={j.href}>
                <a href={j.href}>{j.label}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
    {hero.wall && (
      <ul className="wall">
        {hero.wall.map(({ href, image }) => (
          <li key={href}>
            <Link href={href}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={image.alt} height={image.height} src={image.url} width={image.width} />
            </Link>
          </li>
        ))}
      </ul>
    )}
  </section>
)
