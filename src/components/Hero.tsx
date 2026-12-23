import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** Front page: the title over a roll of labels that unwinds across the screen. Other pages: title and introduction. */
export const Hero: React.FC<{ hero: HeroData; home: boolean }> = ({ hero, home }) => (
  <div className={home ? 'hero' : undefined}>
    <div className={home ? 'wrap hero-text' : 'wrap page-head'}>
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
        alt="Desen: o rolă de etichete autoadezive din care se desfășoară banda cu etichete tipărite, pretipărite și cu cod de bare"
        className="roll"
        height={450}
        src="/rola-etichete.svg"
        width={2600}
      />
    )}
  </div>
)
