import Link from 'next/link'
import React from 'react'

import { getClubs, GROUPS, type LinkItem } from '@/components/ccs/content'
import { A, ClubPicture, Glyph } from '@/components/ccs/ui'

type Props = { variant: 'compact' | 'full'; heading?: string; link?: LinkItem }

export const ClubIndex = async ({ variant, heading, link }: Props) => {
  const clubs = await getClubs()

  if (variant === 'compact')
    return (
      <section className="section wrap">
        {heading && <h2 className="display">{heading}</h2>}
        <ul className="verbs">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <Glyph name={g.glyph} className="verbs__glyph" />
              <h3>{g.verb}</h3>
              <ul className="verbs__clubs">
                {clubs
                  .filter((c) => c.group === g.id)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link href={`/cluburi/${c.slug}`}>{c.name}</Link>
                      <span>{c.kind}</span>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
        {link && (
          <p className="more">
            <A href={link.href}>{link.label}</A>
          </p>
        )}
      </section>
    )

  return (
    <div className="wrap section">
      <nav aria-label="Domenii" className="jump">
        <ul>
          {GROUPS.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>{g.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      {GROUPS.map((g) => (
        <section key={g.id} id={g.id} className="club-group" aria-labelledby={`${g.id}-titlu`}>
          <div className="club-group__head">
            <Glyph name={g.glyph} />
            <h2 id={`${g.id}-titlu`}>{g.name}</h2>
          </div>
          <ul className="club-list">
            {clubs
              .filter((c) => c.group === g.id)
              .map((c) => (
                <li key={c.slug} className="club-row">
                  <ClubPicture club={c} sizes="(max-width: 700px) 100vw, 360px" />
                  <div>
                    <h3>
                      <Link href={`/cluburi/${c.slug}`}>{c.name}</Link>
                    </h3>
                    <p className="club-row__kind">
                      {c.kind}
                      {c.since && `, din ${c.since}`}
                    </p>
                    <p>{c.short}</p>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
