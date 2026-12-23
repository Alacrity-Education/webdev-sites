import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Zones } from './Zones'
import { A, Buttons, joined, Md } from './Md'

/** First screen, on the pale blue of a sky. At home the lightning rod stands beside the title, inside its rings. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.device ? 'hero-home' : 'hero-page'}`}>
    <div className="wrap hero-row">
      <div className="hero-text">
        {hero.parent && (
          <p className="parent">
            <A href={hero.parent.href}>{hero.parent.label}</A>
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
      {hero.device && (
        <figure className="device">
          <Zones />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Captator de paratrăsnet Prevectron 3: con din oțel inoxidabil cu vârf ascuțit, electrozi inferiori și tijă de prindere"
            fetchPriority="high"
            height={731}
            sizes="(min-width: 60rem) 36rem, 26rem"
            src="/images/prevectron-3.webp"
            srcSet="/images/prevectron-3-480.webp 480w, /images/prevectron-3.webp 730w"
            width={730}
          />
          <figcaption>{joined(hero.device)}</figcaption>
        </figure>
      )}
    </div>
  </section>
)
