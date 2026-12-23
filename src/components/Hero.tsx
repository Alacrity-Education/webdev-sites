import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The top of every page stands on a thick line, like a desk. On the front page a printer and its cartridges stand on it. */
export const Hero: React.FC<{ hero: HeroData; home: boolean }> = ({ hero, home }) => (
  <div className={home ? 'desk desk-home' : 'desk'}>
    <div className="wrap">
      <div className="desk-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {home && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt="Desen: o imprimantă de birou care scoate o pagină cu logoul Evo Sprint, un cartuș laser și patru cartușe de cerneală"
          height={424}
          src="/birou-imprimanta.svg"
          width={924}
        />
      )}
    </div>
  </div>
)
