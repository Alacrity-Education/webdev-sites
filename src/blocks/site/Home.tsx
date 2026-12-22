import React from 'react'

import { getGlobal, getInterventions, type FooterData, type Img, type LinkItem } from '@/components/site/content'
import { A, Buttons, Photo, Rich, tie } from '@/components/site/ui'

import { CalendarSource, NextSessions, NoOpenCall, ResultsTable } from './Calls'
import { NewsItems } from './News'

const Section: React.FC<{ heading: string; tint?: boolean; link?: LinkItem; children: React.ReactNode }> = ({
  heading,
  tint,
  link,
  children,
}) => (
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

/** Opening: what the association does and whether a call is open, beside the photograph. */
export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[]; image: Img }> = ({
  title,
  lead,
  links,
  image,
}) => (
  <section className="hero">
    <div className="wrap">
      <div className="hero__text">
        <h1>{tie(title)}</h1>
        <p className="lead">{tie(lead)}</p>
        <div className="notice">
          <h2>Pot depune un proiect acum?</h2>
          <NoOpenCall />
        </div>
        <Buttons links={links} />
      </div>
      <Photo image={image} eager />
    </div>
  </section>
)

export const HomeCalendar: React.FC<{ heading: string }> = ({ heading }) => (
  <Section heading={heading} link={{ label: 'Tot calendarul', href: '/calendar' }}>
    <CalendarSource />
    <NextSessions />
  </Section>
)

const AUDIENCES = [
  { key: 'primarii', title: 'Primării' },
  { key: 'afaceri', title: 'Fermieri, firme și persoane' },
  { key: 'organizatii', title: 'Organizații' },
] as const

/** Guides, by who asks. */
export const HomeGuides: React.FC<{ heading: string; notes: Record<string, string> }> = async ({
  heading,
  notes,
}) => {
  const items = await getInterventions()
  return (
    <Section heading={heading} tint link={{ label: 'Toate ghidurile și formularele', href: '/ghiduri-si-formulare' }}>
      <div className="audiences">
        {AUDIENCES.map((a) => (
          <div key={a.key}>
            <h3>{a.title}</h3>
            <ul>
              {items
                .filter((i) => i.audience.includes(a.key))
                .map((i) => (
                  <li key={i.id}>
                    <A href={`/interventii/${i.slug}`}>{tie(i.name)}</A>
                    {i.docs[0] ? (
                      <A href={i.docs[0].href} className="small">
                        Ghid
                      </A>
                    ) : (
                      <span className="small">ghid nepublicat</span>
                    )}
                  </li>
                ))}
            </ul>
            <p className="small">
              <Rich text={notes[a.key]!} />
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export const HomeResults: React.FC<{ heading: string; note: string }> = ({ heading, note }) => (
  <Section heading={heading} link={{ label: 'Rapoarte și contestații', href: '/rezultate' }}>
    <ResultsTable />
    <p className="small">
      <Rich text={note} />
    </p>
  </Section>
)

export const HomeNews: React.FC<{ heading: string; count: number }> = ({ heading, count }) => (
  <Section heading={heading} link={{ label: 'Toate noutățile', href: '/noutati' }}>
    <NewsItems count={count} />
  </Section>
)

export const HomeContact: React.FC<{ heading: string; text: string[]; image: Img; caption: string }> = async ({
  heading,
  text,
  image,
  caption,
}) => {
  const { contact } = await getGlobal<FooterData>('footer')
  return (
    <section className="section section--tint">
      <div className="wrap split">
        <figure className="picture">
          <Photo image={image} />
          <figcaption>{tie(caption)}</figcaption>
        </figure>
        <div>
          <h2>{heading}</h2>
          {text.map((t) => (
            <p key={t}>
              <Rich text={t} />
            </p>
          ))}
          <Buttons
            links={[
              { label: contact.phone, href: contact.phoneHref },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
      </div>
    </section>
  )
}
