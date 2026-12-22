import React from 'react'
import { getShows } from '@/site/content'
import { DateList, Status } from '@/site/Dates'
import { formatDate } from '@/site/dates'
import { pageMeta } from '@/site/meta'
import { TICKETS } from '@/site/nav'
import { Ext, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { ShowCard } from '@/site/ShowCard'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getShows()).map(({ slug }) => ({ slug }))

const find = async (props: Props) => {
  const { slug } = await props.params
  const shows = await getShows()
  return { shows, show: shows.find((s) => s.slug === slug)! }
}

export const generateMetadata = async (props: Props) => {
  const { show } = await find(props)
  return pageMeta(
    `/spectacole/${show.slug}`,
    show.title,
    `„${show.title}” la Teatrul „Vasilache” din Botoșani. Vârsta recomandată: ${show.age}. ${show.credits
      .map(([role, name]) => `${role}: ${name}`)
      .join('. ')}.`,
  )
}

export default async function ShowPage(props: Props) {
  const { show, shows } = await find(props)
  const near = shows
    .filter((s) => s.slug !== show.slug && s.poster && s.min >= show.min - 1 && s.min <= show.min + 2)
    .sort((a, b) => Math.abs(a.min - show.min) - Math.abs(b.min - show.min) || ((a.id * 7 + show.id) % 11) - ((b.id * 7 + show.id) % 11))
    .slice(0, 4)
  const { quote } = show
  return (
    <>
      <article className="section">
        <div className="wrap show">
          <div className="show-poster">
            {show.poster ? (
              <Pic photo={show.poster} sizes="(min-width: 768px) 420px, 90vw" eager />
            ) : (
              <Todo>afișul spectacolului.</Todo>
            )}
          </div>
          <div className="show-text">
            <p className="back">
              <a href="/spectacole">Spectacole</a>
            </p>
            <h1>{show.title}</h1>
            {show.by && <p className="by">{show.by}</p>}
            <p className="age">
              Vârsta recomandată: <strong>{show.age}</strong>
            </p>
            {show.award && <p>{show.award}</p>}
            {show.text?.map((t) => <p key={t}>{t}</p>)}
            {!show.text && !quote && <Todo>prezentarea spectacolului (teatrul publică doar echipa).</Todo>}
            {quote && (
              <figure className="quote">
                <blockquote>
                  {show.verse ? (
                    <p>
                      {quote.map((l) => (
                        <React.Fragment key={l}>
                          {l}
                          <br />
                        </React.Fragment>
                      ))}
                    </p>
                  ) : (
                    quote.map((l) => <p key={l}>{l}</p>)
                  )}
                </blockquote>
                <figcaption>{show.quoteBy}</figcaption>
              </figure>
            )}

            <h2>Echipa spectacolului</h2>
            <dl className="credits">
              {show.credits.map(([role, name]) => (
                <div key={role}>
                  <dt>{role}</dt>
                  <dd>{name}</dd>
                </div>
              ))}
              <div>
                <dt>Distribuția</dt>
                <dd>{show.cast?.join(', ') ?? 'nepublicată încă'}</dd>
              </div>
              {show.duration && (
                <div>
                  <dt>Durata</dt>
                  <dd>{show.duration}</dd>
                </div>
              )}
              {show.premiere && (
                <div>
                  <dt>Premiera</dt>
                  <dd>{formatDate(show.premiere)}</dd>
                </div>
              )}
            </dl>

            <h2>Când se joacă</h2>
            {show.sessions ? (
              <>
                <p>
                  Reprezentații anunțate în 2026 <Status sessions={show.sessions} />
                </p>
                <DateList sessions={show.sessions} />
              </>
            ) : (
              <Todo>data următoarei reprezentații. Nicio dată publicată la 22 decembrie 2026.</Todo>
            )}
            <p className="buttons">
              <Ext className="btn" href={TICKETS}>
                Bilete pe Entertix
              </Ext>
              <a className="btn ghost" href="/bilete">
                Alte moduri de a cumpăra
              </a>
            </p>
          </div>
        </div>
      </article>
      {near.length > 0 && (
        <Section title="Pentru vârste apropiate" tint>
          <div className="cards">
            {near.map((s) => (
              <ShowCard key={s.slug} show={s} level={3} />
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
