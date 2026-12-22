import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { Plan } from './Plan'

/** First screen. The front page shows the six formwork blocks from above, all at one scale. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <section className={`hero wrap ${hero.sizes ? 'hero-home' : hero.image ? (hero.image.width < 400 ? 'hero-photo hero-small' : 'hero-photo') : ''}`.trim()}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && (
          <p className="lead">
            <Md lang={lang}>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
    </div>
    {hero.image && (
      <figure>
        <Picture lang={lang} media={hero.image} />
        {hero.caption && <figcaption>{hero.caption}</figcaption>}
      </figure>
    )}
    {hero.sizes && (
      <>
        <ul className="sizes">
          {hero.sizes.map((s) => (
            <li key={s.width} style={{ flexGrow: s.width }}>
              <A href={s.href}>
                <span className="dim dim-top">
                  {s.width / 10}
                  <span className="cm"> cm</span>
                </span>
                <Plan d={{ kind: 'formwork', width: s.width, length: s.length }} />
                <span className="size-name">{s.label}</span>
              </A>
            </li>
          ))}
        </ul>
        {hero.note && <p className="note">{joined(hero.note)}</p>}
      </>
    )}
  </section>
)
