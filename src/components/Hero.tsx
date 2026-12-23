import React from 'react'
import type { Hero as HeroData, LineEnd } from '@/types'
import { A, Buttons, joined, Md } from './Md'

const End: React.FC<{ end: LineEnd; kind: string; children: React.ReactNode }> = ({ end, kind, children }) => (
  <div className={`line-end line-${kind}`}>
    <div aria-hidden="true" className="line-draw">
      {children}
    </div>
    <h2>
      <A href={end.href}>{end.label}</A>
    </h2>
    <p>{joined(end.text)}</p>
  </div>
)

/** First screen of every page. The home page continues the line from the company's logo across the whole
 *  screen: it burns as a flame above the gas supply and breaks into lightning above the electrical work. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.line ? 'hero-home' : 'hero-plain'}`}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
        {hero.jump && (
          <nav aria-label="Pe această pagină" className="jump">
            <ul>
              {hero.jump.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{joined(l.label)}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      {hero.line && (
        <div className="line">
          <End end={hero.line.gas} kind="gas">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={202} src="/flacara.svg" width={164} />
          </End>
          <End end={hero.line.electric} kind="electric">
            <svg viewBox="0 0 248 60">
              <path d="M-2 26H84" />
              <path d="M117 56H4000" />
              <path d="M12 56 94 41 84 26 142 18 133 6 243 3 155 20 165 33 107 41 117 56Z" />
            </svg>
          </End>
        </div>
      )}
    </div>
  </section>
)
