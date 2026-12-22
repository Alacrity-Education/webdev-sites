import Link from 'next/link'
import React from 'react'

import type { Club, Img, LinkItem } from '@/components/ccs/content'
import { Glyph, Photo } from '@/components/ccs/ui'

type Props = {
  sign: string[]
  lead: string
  links: LinkItem[]
  windows: { club: Club; image: Img; label: string; focus?: string }[]
}

/**
 * Home page opening: the building from the CCS logo. Rooftop lettering, cornice
 * and five windows, each one a club.
 */
export const Facade: React.FC<Props> = ({ sign, lead, links, windows }) => (
  <section className="facade">
    <div className="facade__sky">
      <div className="wrap">
        <h1 className="facade__sign">
          {sign.map((s, i) => (
            <React.Fragment key={s}>
              {i > 0 && ' '}
              <span>{s}</span>
            </React.Fragment>
          ))}{' '}
          <span className="sr-only">din Iași</span>
        </h1>
      </div>
      <div className="facade__cornice" />
      <div className="facade__wall">
        <ul className="facade__windows">
          {windows.map((w, i) => (
            <li key={w.club.slug}>
              <Link href={`/cluburi/${w.club.slug}`}>
                <span className="facade__tall">
                  <Photo
                    image={w.image}
                    focus={w.focus}
                    alt=""
                    eager
                    sizes="(max-width: 700px) 60vw, 700px"
                  />
                </span>
                <span className="facade__low">
                  <Glyph name={w.club.glyph} />
                  <span>{w.label}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="wrap facade__ground">
      <p className="lead">{lead}</p>
      <ul className="facade__links">
        {links.map((l, i) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className={i === 0 ? 'button button--big' : 'button button--big button--line'}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
