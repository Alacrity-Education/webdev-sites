import React from 'react'
import { getProgramme, getShows, plain } from '@/site/content'
import { ageLabel, KIND } from '@/site/labels'
import { pageMeta } from '@/site/meta'
import { Ext, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { ShowDates } from '@/site/Programme'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getShows()).map(({ slug }) => ({ slug }))
const find = async ({ params }: Props) => {
  const { slug } = await params
  return (await getShows()).find((s) => s.slug === slug)!
}
export const generateMetadata = async (props: Props) => {
  const s = await find(props)
  return pageMeta(
    `/repertoriu/${s.slug}`,
    plain(s.title),
    `„${plain(s.title)}”${s.by ? `, ${plain(s.by)}` : ''}: date, bilete, distribuție și prezentare. Teatrul „Alexandru Davila” Pitești.`,
  )
}

export default async function Page(props: Props) {
  const s = await find(props)
  const dates = (await getProgramme()).filter((p) => p.slug === s.slug)
  const facts = [
    ['Vârsta', ageLabel(s.age)],
    ['Durata', s.duration],
    ['Premiera', s.premiere],
  ].filter((f) => f[1])
  const missing = [s.age === undefined && 'vârsta recomandată', !s.duration && 'durata'].filter(Boolean)
  const poster = s.poster ?? s.photo
  return (
    <article className="section">
      <div className="wrap show">
        <div className="show-poster">{poster && <Pic photo={poster} sizes="(min-width: 768px) 420px, 90vw" eager />}</div>
        <div className="show-text">
          <p className="back">
            <a href="/repertoriu">Repertoriu</a> / {KIND[s.kind]}
          </p>
          <h1>{s.title}</h1>
          {s.by && <p className="by">{s.by}</p>}
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h2>Date și bilete</h2>
          <ShowDates items={dates} />
          {s.text.length > 0 ? <h2>Despre spectacol</h2> : null}
          {s.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {!s.text.length && <Todo>textul de prezentare al spectacolului.</Todo>}
          {missing.length > 0 && <Todo>{missing.join(' și ')}.</Todo>}
          {s.poster && s.photo && !/din afiș/.test(s.photo.alt) && (
            <figure className="scene">
              <Pic photo={s.photo} sizes="(min-width: 1024px) 650px, 90vw" />
            </figure>
          )}
          {s.cast.length > 0 && (
            <>
              <h2>Distribuția</h2>
              <dl className="credits">
                {s.cast.map(([role, name], i) =>
                  role ? (
                    <div key={i}>
                      <dt>{role}</dt>
                      <dd>{name}</dd>
                    </div>
                  ) : null,
                )}
              </dl>
              {s.cast.some(([role]) => !role) && (
                <p>
                  {s.cast
                    .filter(([role]) => !role)
                    .map(([, name]) => name)
                    .join(', ')}
                </p>
              )}
            </>
          )}
          {s.credits.length > 0 && (
            <>
              <h2>Echipa artistică</h2>
              <dl className="credits">
                {s.credits.map(([role, name]) => (
                  <div key={role + name}>
                    <dt>{role}</dt>
                    <dd>{name}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          <p className="more">
            <Ext href={s.source}>{s.more ? 'Prezentarea completă și galeria foto' : 'Galeria foto și caseta tehnică'}</Ext>
          </p>
        </div>
      </div>
    </article>
  )
}
