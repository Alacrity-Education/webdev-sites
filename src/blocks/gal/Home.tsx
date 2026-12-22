import React from 'react'

import { OpenCalls } from '@/components/gal/Calls.client'
import {
  getCalls,
  getGlobal,
  getInterventions,
  getNews,
  type FooterData,
  type Img,
  type LinkItem,
} from '@/components/gal/content'
import { formatDate } from '@/components/gal/dates'
import { TerritoryMap } from '@/components/gal/TerritoryMap'
import { A, Buttons, Photo, Rich } from '@/components/gal/ui'

import { callId, CHECKED } from './Calls'
import { FundList } from './Data'
import { NewsItem } from './News'

const Section: React.FC<{
  heading: string
  tint?: boolean
  link?: LinkItem
  children: React.ReactNode
}> = ({ heading, tint, link, children }) => (
  <section className={tint ? 'section section--tint' : 'section'}>
    <div className="wrap">
      <div className="section__head">
        <h2>{heading}</h2>
        {link && <A href={link.href}>{link.label}</A>}
      </div>
      {children}
    </div>
  </section>
)

/** Opening: what the association does, and where, drawn as a map. */
export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[] }> = ({
  title,
  lead,
  links,
}) => (
  <section className="hero">
    <div className="wrap">
      <div className="hero__text">
        <h1>
          <Rich text={title} />
        </h1>
        <p className="lead">
          <Rich text={lead} />
        </p>
        <Buttons links={links} />
      </div>
      <TerritoryMap />
    </div>
  </section>
)

/** What most visitors come for: is a call open, what are the results, who can help. */
export const HomeStatus: React.FC<{
  none: string
  results: string
  help: string
}> = async ({ none, results, help }) => {
  const calls = await getCalls()
  const { contact } = await getGlobal<FooterData>('footer')
  return (
    <section className="status">
      <div className="wrap">
        <div>
          <h2>Pot depune un proiect acum?</h2>
          <OpenCalls
            calls={calls.map((c) => ({
              from: c.from,
              to: c.to,
              title: c.title,
              href: `/sesiuni-de-finantare#${callId(c)}`,
            }))}
            none={
              <p>
                <Rich text={none} />
              </p>
            }
          />
          <p className="small">Verificat la {formatDate(CHECKED)}.</p>
          <p>
            <A href="/calendar-sesiuni">Calendarul sesiunilor</A>
          </p>
        </div>
        <div>
          <h2>Unde văd rezultatele?</h2>
          <p>
            <Rich text={results} />
          </p>
          <p>
            <A href="/rapoarte-de-selectie">Rapoarte de selecție</A>
          </p>
        </div>
        <div>
          <h2>Cu cine vorbesc?</h2>
          <p>
            <Rich text={help} />
          </p>
          <p>
            <a href={contact.phoneHref}>{contact.phone}</a>, <a href={contact.mobileHref}>{contact.mobile}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}

export const HomeFunding: React.FC<{ heading: string; lead: string }> = async ({ heading, lead }) => (
  <Section heading={heading} link={{ label: 'Toate intervențiile', href: '/interventii' }}>
    <p className="lead">
      <Rich text={lead} />
    </p>
    <FundList items={await getInterventions()} />
  </Section>
)

export const HomeResults: React.FC<{
  heading: string
  lead: string
  image: Img
  caption: string
  items: [string, string][]
  link: LinkItem
}> = ({ heading, lead, image, caption, items, link }) => (
  <section className="section section--tint">
    <div className="wrap split">
      <div>
        <h2>{heading}</h2>
        <p>{lead}</p>
        <dl className="numbers">
          {items.map(([n, what]) => (
            <div key={what}>
              <dt>{what}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
        <p>
          <A href={link.href}>{link.label}</A>
        </p>
      </div>
      <figure className="picture">
        <Photo image={image} />
        <figcaption>{caption}</figcaption>
      </figure>
    </div>
  </section>
)

export const HomeNews: React.FC<{ heading: string; count: number }> = async ({ heading, count }) => (
  <Section heading={heading} link={{ label: 'Toate noutățile', href: '/informare' }}>
    <ul className="news">
      {(await getNews()).slice(0, count).map((n) => (
        <NewsItem key={n.id} item={n} short />
      ))}
    </ul>
  </Section>
)

export const HomeContact: React.FC<{ heading: string; text: string; links: LinkItem[]; image: Img; caption: string }> = ({
  heading,
  text,
  links,
  image,
  caption,
}) => (
  <section className="section section--tint">
    <div className="wrap split">
      <figure className="picture">
        <Photo image={image} />
        <figcaption>{caption}</figcaption>
      </figure>
      <div>
        <h2>{heading}</h2>
        <p>
          <Rich text={text} />
        </p>
        <Buttons links={links} />
      </div>
    </div>
  </section>
)
