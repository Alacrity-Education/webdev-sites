import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Crane } from './Crane'
import { Buttons, joined, Md } from './Md'

/** First screen. The home page has the crane; on the others the colour names the trade:
 *  yellow for lifting equipment, indigo for the print shop, pale for the rest. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : `hero-bar hero-${hero.tone ?? 'pale'}`}`}>
    <div className="wrap hero-text">
      <h1>
        {/* On the home page each sentence, one per trade, starts its own line. */}
        {home ? hero.title.split(/(?<=\.) /).map((t) => <span key={t}>{t} </span>) : joined(hero.title)}
      </h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {home && <Crane />}
  </section>
)
