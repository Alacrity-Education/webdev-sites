import React from 'react'

import { ByState, CallState, Until } from '@/components/gal/Calls.client'
import {
  callId,
  CHECKED,
  euro,
  getCalls,
  getInterventions,
  getNews,
  type Img,
  type LinkItem,
} from '@/components/gal/content'
import { formatRange } from '@/components/gal/dates'
import { River } from '@/components/gal/Logo'
import { TerritoryMap } from '@/components/gal/TerritoryMap'
import { A, Buttons, Figure, Photo, Rich, tie } from '@/components/gal/ui'

import { NewsItems } from './News'

const Head: React.FC<{ heading: string; link?: LinkItem }> = ({ heading, link }) => (
  <div className="section__head">
    <h2>{heading}</h2>
    {link && <A href={link.href}>{link.label}</A>}
  </div>
)

export const HomeHero: React.FC<{
  title: string
  lead: string
  image: Img
  credit: string
  links: LinkItem[]
}> = ({ title, lead, image, credit, links }) => (
  <section className="hero">
    <div className="hero__photo">
      <Photo image={image} sizes="100vw" eager />
      <p className="hero__credit">{credit}</p>
      <River />
    </div>
    <div className="wrap hero__text">
      <h1>{title}</h1>
      <div>
        <p className="lead">
          <Rich text={lead} />
        </p>
        <Buttons links={links} />
      </div>
    </div>
  </section>
)

/** Calls that are open or announced, each with its state today. */
export const HomeCalls: React.FC<{
  heading: string
  none: string
  consult: string
  consultUntil: string
}> = async ({ heading, none, consult, consultUntil }) => (
  <section className="section section--tint">
    <div className="wrap">
      <Head heading={heading} link={{ label: 'Calendarul sesiunilor', href: '/calendar' }} />
      <div className="call-rows">
        <ByState
          which="active"
          asOf={CHECKED}
          // The one that closes first comes first.
          items={(await getCalls())
            .sort((a, b) => a.to.localeCompare(b.to))
            .map((c) => ({
              key: c.number,
              from: c.from,
              to: c.to,
              node: (
                <div className="call-row">
                  <h3>
                    <A href={`/sesiuni#${callId(c)}`}>{tie(c.title)}</A>
                  </h3>
                  <p className="call-row__when">
                    {formatRange(c.from, c.to)}
                    <CallState from={c.from} to={c.to} />
                  </p>
                  <p className="call-row__sum">
                    <strong>{euro(c.budget)}</strong>
                    {c.max && <span>cel mult {euro(c.max)} pe proiect</span>}
                  </p>
                </div>
              ),
            }))}
          none={
            <p>
              <Rich text={none} />
            </p>
          }
        />
      </div>
      <Until until={consultUntil} asOf={CHECKED}>
        <p className="call-rows__note">
          <Rich text={consult} />
        </p>
      </Until>
    </div>
  </section>
)

/** Who can ask for money, and for what. */
export const HomeWho: React.FC<{
  heading: string
  lead: string
  rows: { who: string; items: number[] }[]
  note: string
}> = async ({ heading, lead, rows, note }) => {
  const all = await getInterventions()
  return (
    <section className="section">
      <div className="wrap">
        <Head heading={heading} link={{ label: 'Toate intervențiile', href: '/interventii' }} />
        <p className="lead">{lead}</p>
        <dl className="who">
          {rows.map((r) => (
            <div key={r.who}>
              <dt>{tie(r.who)}</dt>
              {r.items.map((id) => {
                const i = all.find((x) => x.id === id)!
                return (
                  <dd key={id}>
                    <A href={`/interventii/${i.slug}`}>{tie(i.name)}</A> <span>{i.code}</span>
                  </dd>
                )
              })}
            </div>
          ))}
        </dl>
        <p className="small">{note}</p>
      </div>
    </section>
  )
}

export const HomeResults: React.FC<{
  heading: string
  image: Img
  caption: string
  items: [string, string][]
  text: string
  links: LinkItem[]
}> = ({ heading, image, caption, items, text, links }) => (
  <section className="section section--tint">
    <div className="wrap split">
      <Figure image={image} caption={caption} />
      <div>
        <h2>{heading}</h2>
        <dl className="numbers">
          {items.map(([n, what]) => (
            <div key={what}>
              <dt>{what}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
        <p className="small">{tie(text)}</p>
        <Buttons links={links} />
      </div>
    </div>
  </section>
)

export const HomeNews: React.FC<{ heading: string; count: number }> = async ({
  heading,
  count,
}) => (
  <section className="section">
    <div className="wrap">
      <Head heading={heading} link={{ label: 'Toate noutățile', href: '/noutati' }} />
      <NewsItems items={(await getNews()).slice(0, count)} />
    </div>
  </section>
)

export const HomeTerritory: React.FC<{ heading: string; text: string; link: LinkItem }> = ({
  heading,
  text,
  link,
}) => (
  <section className="section section--last">
    <div className="wrap split split--map">
      <div>
        <h2>{heading}</h2>
        <p className="lead">{tie(text)}</p>
        <Buttons links={[link]} />
      </div>
      <TerritoryMap />
    </div>
  </section>
)
