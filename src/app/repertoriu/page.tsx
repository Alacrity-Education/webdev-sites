import React from 'react'
import { getShows } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { PageHead, Section } from '@/site/parts'
import { Repertoire } from '@/site/Repertoire'

export const metadata = pageMeta(
  '/repertoriu',
  'Repertoriu curent',
  'Repertoriul curent al Teatrului „Alexandru Davila” Pitești: teatru, revistă și spectacole pentru copii, cu afișe și distribuții.',
)

export default async function Page() {
  const shows = (await getShows()).map(({ slug, title, kind, by, sessions, poster, photo, credits }) => {
    const lead = credits.find(([role]) => /^(Regi|Dramatizarea și regia|Adaptarea scenică|Coordonator)/.test(role))
    return {
      slug,
      title,
      kind,
      by,
      sessions,
      poster,
      photo: poster ? undefined : photo,
      director: lead && `${lead[0].startsWith('Coord') ? 'coordonator' : 'regia'} ${lead[1]}`,
    }
  })
  return (
    <>
      <PageHead title="Repertoriu curent">
        <p>
          Toate spectacolele din repertoriu. Sub afiș apare data următoarei reprezentații, dacă este anunțată.
        </p>
      </PageHead>
      <Section>
        <Repertoire shows={shows} />
      </Section>
    </>
  )
}
