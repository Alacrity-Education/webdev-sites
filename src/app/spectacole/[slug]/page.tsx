import React from 'react'
import { getShows, plain } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { Ext, Facts, Todo } from '@/site/parts'
import { Gallery, Pic } from '@/site/Pic'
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
    `/spectacole/${s.slug}`,
    plain(s.title),
    `„${plain(s.title)}”, ${plain(s.by)}. Prezentare, distribuție, date și bilete la Teatrul „Tudor Vianu” Giurgiu.`,
  )
}

export default async function Page(props: Props) {
  const s = await find(props)
  const price = s.free
    ? 'Acces gratuit'
    : s.school
      ? null
      : s.kind === 'copii'
        ? 'Copil 12 lei, adult 15 lei'
        : 'Întreg 35 lei, elev sau student 15 lei, pensionar 20 lei. La premieră, 40 lei'
  const missing = ['vârsta recomandată', !s.duration && 'durata'].filter(Boolean).join(' și ')
  return (
    <article className="section">
      <div className="wrap show">
        <div className="show-poster">
          <Pic photo={s.poster} sizes="(min-width: 900px) 420px, 90vw" eager />
        </div>
        <div>
          <p className="back">
            <a href="/spectacole">Spectacole</a> /{' '}
            {s.school ? 'În deplasare' : s.kind === 'copii' ? 'Pentru copii' : 'Adulți și tineri'}
          </p>
          <h1>{s.title}</h1>
          <p className="by">
            {s.by}
            {s.director && (
              <>
                <br />
                {s.director}
              </>
            )}
          </p>
          <Facts
            items={[
              ['Pentru cine', s.audience ?? 'Vârsta nu este publicată'],
              [
                'Durata',
                s.duration ??
                  (s.slot ? (
                    <>
                      Nu este publicată <br />
                      <span className="soft">În calendarul teatrului: {s.slot}</span>
                    </>
                  ) : (
                    'Nu este publicată'
                  )),
              ],
              ['Premiera', s.premiere],
              ...(price ? ([['Bilete', price]] as [string, string][]) : []),
            ]}
          />
          <h2>Date</h2>
          <ShowDates items={s.sessions} />
          <p className="buttons">
            {!s.free && (
              <a className="btn" href="/bilete">
                Cum cumperi bilete
              </a>
            )}
            {s.ticket && (
              <Ext className="btn ghost" href={s.ticket}>
                Pagina de pe bilete.ro
              </Ext>
            )}
          </p>
          <h2>Despre spectacol</h2>
          {s.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <Todo>{missing}.</Todo>
          {(s.cast || s.credits.length > 0) && (
            <>
              <h2>Distribuție și echipă</h2>
              <dl className="credits">
                {s.cast && (
                  <div>
                    <dt>Distribuția</dt>
                    <dd>{s.cast}</dd>
                  </div>
                )}
                {s.credits.map(([role, name]) => (
                  <div key={role}>
                    <dt>{role}</dt>
                    <dd>{name}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {s.gallery.length > 0 && (
            <>
              <h2>Fotografii</h2>
              <Gallery photos={s.gallery} credit={s.photoCredit} />
            </>
          )}
          <p className="more">
            {s.video && <Ext href={s.video}>Trailer pe YouTube</Ext>}
            <Ext href={s.source}>Pagina de pe site-{'\u2060'}ul oficial</Ext>
          </p>
        </div>
      </div>
    </article>
  )
}
