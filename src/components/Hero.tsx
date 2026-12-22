import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen: on the home page beside the seashore drawn from the logo's gull and wave,
 *  elsewhere a pale band with the gull. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-plain'}`}>
    <div className="hero-text">
      <div>
        {hero.parent && (
          <p className="crumb">
            <Link href={hero.parent.href}>{hero.parent.label}</Link>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {home && (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt="" className="hero-art" fetchPriority="high" height={900} src="/desen.svg" width={1200} />
    )}
  </section>
)
