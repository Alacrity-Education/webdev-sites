import React from 'react'
import { getShows } from '@/site/content'
import { card, inEnglish } from '@/site/english'
import { pageMeta } from '@/site/meta'
import { PageHead, Section } from '@/site/parts'
import { ShowCard } from '@/site/ShowCard'

export const metadata = pageMeta('/en/performances', 'Performances', 'Performances of “Prichindel” Puppet Theatre Alba Iulia, with recommended age and running time.', 'en')

export default async function Performances() {
  const shows = await getShows()
  const list = inEnglish(shows)
  return (
    <>
      <PageHead title="Performances">
        <p>
          {list.length} performances described in English by the theatre. The{' '}
          <a href="/spectacole">full repertoire</a>, in Romanian, has {shows.length}.
        </p>
      </PageHead>
      <Section>
        <div className="cards">
          {list.map((s) => (
            <ShowCard key={s.slug} show={card(s)} lang="en" />
          ))}
        </div>
      </Section>
    </>
  )
}
