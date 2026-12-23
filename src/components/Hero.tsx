import Link from 'next/link'
import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** One line drawing per service, in the order of the four squares. */
const ICONS = [
  // offset: cylinders with the sheet running between them
  <React.Fragment key="o">
    <circle cx="20" cy="17" r="10" />
    <circle cx="20" cy="17" r="2" />
    <circle cx="33" cy="38" r="10" />
    <circle cx="33" cy="38" r="2" />
    <path d="M2 27.5h46" />
  </React.Fragment>,
  // digital: a sheet built from dots
  <React.Fragment key="d">
    <path d="M9 4h32v42H9z" />
    <path d="M15 11h6v6h-6zM27 11h6v6h-6zM21 17h6v6h-6zM15 23h6v6h-6zM27 23h6v6h-6z" fill="currentColor" stroke="none" />
    <path d="M16 36h18" />
  </React.Fragment>,
  // finishing: a spiral-bound booklet
  <React.Fragment key="f">
    <path d="M12 6h30v38H12z" />
    <path d="M7 12h10M7 19h10M7 26h10M7 33h10M7 40h10M24 16h11M24 22h11" />
  </React.Fragment>,
  // direct mailing: an envelope
  <React.Fragment key="m">
    <path d="M4 11h42v29H4z" />
    <path d="M4 12l21 17 21-17" />
  </React.Fragment>,
]

/** Left edge of each drawing, so that it lines up with the label below it. */
const LEFT = [1, 8, 6, 3]

/** Front page: title beside the four squares of the logo, one per service. Other pages: title and introduction. */
export const Hero: React.FC<{ hero: HeroData; home: boolean }> = ({ hero, home }) => (
  <div className={home ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.services && (
        <nav aria-label="Servicii">
          <ul className="squares">
            {hero.services.map((s, i) => (
              <li key={s.href}>
                <Link href={s.href}>
                  <svg aria-hidden="true" viewBox={`${LEFT[i]} 0 50 50`}>
                    {ICONS[i]}
                  </svg>
                  <span>{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  </div>
)
