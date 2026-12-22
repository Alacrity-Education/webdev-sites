import React from 'react'
import { Ended } from '@/site/components/Ended'
import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { EMAIL, OFFICIAL, PHONE } from '@/site/facts'
import { FESTIVALS } from '@/site/festivals'
import { DAYS, dayNumber, formatRange, monthName, weekday } from '@/site/lib/dates'
import { hour } from '@/site/lib/events'
import { pageMeta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
const get = async (params: Props['params']) => {
  const { slug } = await params
  return FESTIVALS.find((f) => f.slug === slug)!
}
export const dynamicParams = false
export const generateStaticParams = () => FESTIVALS.map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => {
  const f = await get(params)
  return pageMeta(
    `/festivaluri/${f.slug}`,
    f.name,
    `${formatRange(f.start, f.end)}, ${f.place}. ${f.lead}`,
  )
}

export default async function FestivalPage({ params }: Props) {
  const f = await get(params)
  const [first, ...rest] = await Promise.all(f.photos.map(photo))
  const poster = f.poster ? await photo(f.poster) : null
  const days = [...new Set(f.program.map(([d]) => d))]
  return (
    <>
      <PageHead lead={f.lead} title={f.name} />
      <div className="wrap band with-side">
        <div className="prose">
          <h2>Ediția 2026</h2>
          <Ended end={f.end} time={f.time}>
            <p>
              <strong>Ediția 2026 s-⁠a încheiat.</strong>
            </p>
          </Ended>
          <Facts
            rows={[
              [
                'Când',
                `${f.start === f.end ? `${DAYS[weekday(f.start)]}, ` : ''}${formatRange(f.start, f.end)}`,
              ],
              ['Unde', f.place],
              ...(f.edition
                ? ([['Ediția', f.edition.replace('ediția ', '')]] as [string, string][])
                : []),
            ]}
          />
          {f.note && <p className="source">{f.note}</p>}
          {f.program.length > 0 && (
            <dl className="steps">
              {days.map((d) => (
                <React.Fragment key={d}>
                  {f.program
                    .filter((p) => p[0] === d)
                    .map(([, h, what], i) => (
                      <div className={i ? undefined : 'first'} key={what}>
                        <dt>
                          <span className={i ? 'vh' : undefined}>
                            {DAYS[weekday(d)]}, {dayNumber(d)} {monthName(d)}{' '}
                          </span>
                          {h && <b>{hour(h)}</b>}
                        </dt>
                        <dd>{what}</dd>
                      </div>
                    ))}
                </React.Fragment>
              ))}
            </dl>
          )}
          <p>
            <Todo>{f.todo}</Todo>
          </p>
          {first && (
            <Pic className="shot" eager photo={first} sizes="(min-width: 900px) 720px, 92vw" />
          )}
          <h2>Despre festival</h2>
          {f.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {rest.map((p) => (
            <Pic className="shot" key={p.id} photo={p} sizes="(min-width: 900px) 720px, 92vw" />
          ))}
          {f.lists.map((l) => (
            <div key={l.title}>
              <h2>{l.title}</h2>
              <ul className={l.items.length > 5 ? 'dots two' : 'dots'}>
                {l.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <aside>
          {poster && (
            <Pic className="poster" photo={poster} sizes="(min-width: 900px) 380px, 92vw" />
          )}
          <h2>Pe site-ul oficial</h2>
          <ul className="rows">
            {f.links.map(([label, slug]) => (
              <li key={slug}>
                <Ext href={`${OFFICIAL}/evenimente/${slug}`}>{label}</Ext>
              </li>
            ))}
          </ul>
          <h2>Întrebări</h2>
          <ul className="rows">
            <li>
              <a href={PHONE.href}>{PHONE.label}</a>
            </li>
            <li>
              <a className="break" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </>
  )
}
