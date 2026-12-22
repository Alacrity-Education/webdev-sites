import React from 'react'
import { getShows } from '@/site/content'
import { card, director, inEnglish } from '@/site/english'
import { pageMeta } from '@/site/meta'
import { TICKETS } from '@/site/nav'
import { near } from '@/site/near'
import { Ext, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { ShowCard } from '@/site/ShowCard'
import { Text } from '@/site/ShowPage'
import { ageEn, minutesEn, premiereEn } from '@/site/text'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => inEnglish(await getShows()).map(({ slug }) => ({ slug }))

const find = async (props: Props) => {
  const { slug } = await props.params
  const shows = inEnglish(await getShows())
  return { shows, show: shows.find((s) => s.slug === slug)! }
}

export const generateMetadata = async (props: Props) => {
  const { show } = await find(props)
  return pageMeta(
    `/en/performances/${show.slug}`,
    show.en!.title,
    `“${show.en!.title}” at “Prichindel” Puppet Theatre Alba Iulia: ${ageEn(show)}, ${minutesEn(show.minutes)}.`,
    'en',
  )
}

export default async function Page(props: Props) {
  const { show, shows } = await find(props)
  const en = show.en!
  const by = director(show)
  return (
    <>
      <article className="section">
        <div className="wrap show">
          <div className="show-poster">
            <Pic photo={show.poster} sizes="(min-width: 768px) 400px, 90vw" eager alt={`Poster of “${en.title}”, in Romanian`} />
          </div>
          <div className="show-text">
            <p className="back">
              <a href="/en/performances">Performances</a>
            </p>
            <h1>{en.title}</h1>
            {en.by?.map((b) => (
              <p key={b} className="by">
                {b}
              </p>
            ))}
            <dl className="ticket">
              <div>
                <dt>Recommended for</dt>
                <dd>{ageEn(show)}</dd>
              </div>
              <div>
                <dt>Running time</dt>
                <dd>{minutesEn(show.minutes)}</dd>
              </div>
              {show.premiere && (
                <div>
                  <dt>Premiere</dt>
                  <dd>{premiereEn(show.premiere)}</dd>
                </div>
              )}
              {by && (
                <div>
                  <dt>Directed by</dt>
                  <dd>{by}</dd>
                </div>
              )}
            </dl>
            {en.text ? <Text items={en.text} /> : <p>The theatre has not published a description of this performance in English.</p>}
            {en.textBy && <p className="signed">{en.textBy}</p>}
            <p className="buttons">
              <Ext className="btn" href={TICKETS} lang="en">
                Tickets on Eventim
              </Ext>
              <a className="btn ghost" href={`/spectacole/${show.slug}`}>
                Cast and dates, in Romanian
              </a>
            </p>
          </div>
        </div>
        {show.photos && (
          <div className="wrap">
            <ul className="photos" data-n={show.photos.length}>
              {show.photos.map((p, i) => (
                <li key={p.id}>
                  <Pic photo={p} sizes="(min-width: 768px) 33vw, 100vw" alt={`Scene ${i + 1} from “${en.title}”`} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
      <Section title="For a similar age" tint>
        <div className="cards">
          {near(show, shows).map((s) => (
            <ShowCard key={s.slug} show={card(s)} level={3} lang="en" />
          ))}
        </div>
      </Section>
    </>
  )
}
