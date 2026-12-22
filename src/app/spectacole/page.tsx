import React from 'react'
import { getShows } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { PageHead, Section } from '@/site/parts'
import { ShowList } from '@/site/ShowList'

export const metadata = pageMeta(
  '/spectacole',
  'Spectacole',
  'Repertoriul Teatrului „Vasilache” din Botoșani, după vârsta copilului: afișe, distribuții și povestea fiecărui spectacol.',
)

export default async function Shows() {
  const shows = await getShows()
  const cards = shows.map(({ slug, title, age, min, max, poster }) => ({ slug, title, age, min, max, poster }))
  const studio = shows.filter((s) => s.studio)
  return (
    <>
      <PageHead title="Spectacole">
        <p>Alege vârsta copilului și vezi ce i se potrivește, după recomandările teatrului.</p>
      </PageHead>
      <Section>
        <ShowList shows={cards} />
      </Section>
      <Section title="Studioul de teatru pentru tineret" tint>
        <p>
          Sub acest nume, teatrul joacă spectacole pentru adolescenți și tineri:{' '}
          {studio.map((s, i) => (
            <React.Fragment key={s.slug}>
              {i > 0 && (i === studio.length - 1 ? ' și ' : ', ')}
              <a href={`/spectacole/${s.slug}`}>{s.title}</a>
            </React.Fragment>
          ))}
          .
        </p>
      </Section>
      <Section title="De văzut acasă">
        <p>
          Pe platforma E-Theatrum se pot vedea, contra cost sau cu abonament lunar, „Motanul încălțat”,
          „Soacra cu trei nurori”, „Îmblânzirea scorpiei”, „Scufița roșie”, „Fram, ursul polar”, „Ursul
          păcălit de vulpe”, „Copiii stau în camera lor”, „Omul de zăpadă care voia să întâlnească
          soarele”, „Pinocchio” și „Aventurile lui Gulliver” (după raportul teatrului pe 2025).
        </p>
      </Section>
    </>
  )
}
