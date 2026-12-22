import React from 'react'
import { getShows } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { PageHead, Section } from '@/site/parts'
import { ShowList } from '@/site/ShowList'

export const metadata = pageMeta(
  '/spectacole',
  'Repertoriu curent',
  'Spectacolele Teatrului de Păpuși „Prichindel” Alba Iulia, cu vârsta recomandată și durata fiecăruia.',
)

export default async function Shows() {
  const shows = await getShows()
  return (
    <>
      <PageHead title="Repertoriu curent">
        <p>Alege vârsta și vezi ce spectacole i se potrivesc, după recomandările teatrului.</p>
      </PageHead>
      <Section>
        <ShowList
          shows={shows.map(({ slug, title, min, max, minutes, poster }) => ({ slug, title, min, max, minutes, poster }))}
        />
        <p className="more">
          <a href="/spectacole/arhiva">Arhiva spectacolelor</a>
        </p>
      </Section>
    </>
  )
}
