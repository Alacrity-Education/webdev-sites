import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** Top of a page. On the front page the slogan stands between the wings of the company's eagle. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero-home' : 'hero'}>
    <div className={home ? 'hero-text' : 'wrap'}>
      <h1>
        {/* One sentence per line on the front page. */}
        {home
          ? hero.title.split(/(?<=\.) /).map((s) => (
              <span key={s}>{s} </span>
            ))
          : joined(hero.title)}
      </h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {home && (
      <div className="scene">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" height={3530} src="/vultur-scena.svg" width={4736} />
      </div>
    )}
  </section>
)
