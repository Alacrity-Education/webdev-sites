import React from 'react'
import { getPhoto, getShows } from '@/site/content'
import { card, inEnglish } from '@/site/english'
import { pageMeta } from '@/site/meta'
import { FITAB, TICKETS } from '@/site/nav'
import { Ext, Fact, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { ShowCard } from '@/site/ShowCard'

export const metadata = pageMeta(
  '/en',
  null,
  'Puppet theatre in Alba Iulia, Romania: performances with recommended age and running time, tickets and contact.',
  'en',
)

export default async function Home() {
  const [shows, hero] = await Promise.all([getShows(), getPhoto(1040)])
  const list = inEnglish(shows)
  return (
    <>
      <section className="hero">
        <Pic photo={hero} sizes="(min-width: 900px) 100vw, 150vw" eager alt="An elephant puppet on the puppet stage, in front of a painted sun" />
        <div className="wrap">
          <div className="hero-card">
            <h1>Puppet theatre in Alba Iulia</h1>
            <p>Performances for children aged 3 and over, and for teenagers and adults. Most are in Romanian.</p>
            <p className="buttons">
              <a className="btn yellow" href="/en/performances">
                See the performances
              </a>
              <a className="btn line" href="/en/contact">
                Visit us
              </a>
            </p>
          </div>
        </div>
      </section>
      <Section title="Newest performances">
        <div className="cards">
          {list.slice(0, 4).map((s) => (
            <ShowCard key={s.slug} show={card(s)} level={3} lang="en" />
          ))}
        </div>
        <p className="more">
          <a href="/en/performances">All {list.length} performances described in English</a>
        </p>
      </Section>
      <Section title="Tickets" tint>
        <dl className="prices">
          <Fact title="Children and pupils">8 lei</Fact>
          <Fact title="Students and pensioners">15 lei</Fact>
          <Fact title="Adults">35 lei</Fact>
        </dl>
        <p>
          Online on Eventim, or in cash at the theatre box office, Monday to Friday, 9:00–14:00. The{' '}
          <a href="/program">programme</a> is in Romanian.
        </p>
        <p className="buttons">
          <Ext className="btn" href={TICKETS} lang="en">
            Buy on Eventim
          </Ext>
        </p>
      </Section>
      <Section title="“Stories” International Theatre Festival">
        <p>
          The theatre organises the festival in Alba Iulia. The 19th edition was scheduled for 16–22 May 2026. Dates for 2027
          had not been published on 22 December 2026.
        </p>
        <p>
          <Ext href={FITAB} lang="en">
            Festival website, in Romanian
          </Ext>
        </p>
      </Section>
    </>
  )
}
