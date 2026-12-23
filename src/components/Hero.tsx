import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The truck of the logo, driving on a road line. */
export const Truck: React.FC = () => (
  <div className="truck">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={960} src="/camion-alb.svg" width={2540} />
  </div>
)

/** First screen. The home page opens the two activities side by side, as doors; an inner page can show
 *  one wide photo or the truck. The wide photos are 1000 px, so they stay inside the page width. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero${hero.doors ? ' hero-home' : ''}`}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        <div>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      {hero.doors && (
        <ul className="doors">
          {hero.doors.map((d) => (
            <li key={d.href}>
              <A className="door" href={d.href}>
                {d.image ? <Picture focus={d.focus} media={d.image} priority /> : <Truck />}
                <div className="door-text">
                  <h2>
                    {d.title}
                    <span aria-hidden="true"> →</span>
                  </h2>
                  <p>{joined(d.text)}</p>
                </div>
              </A>
            </li>
          ))}
        </ul>
      )}
      {hero.image && (
        <figure className="hero-image">
          <Picture media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
      {hero.drawing && (
        <div className="hero-image">
          <Truck />
        </div>
      )}
    </div>
  </section>
)
