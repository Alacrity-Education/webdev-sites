import { Ended, UntilOver } from '@/site/components/Events'
import { Arc, Ext, PageHead, Pic } from '@/site/components/ui'
import { events } from '@/site/content'
import { DAYS, formatDate, weekday } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
const get = async (params: Props['params']) => {
  const { slug } = await params
  return (await events()).find((e) => e.slug === slug)!
}
export const dynamicParams = false
export const generateStaticParams = async () => (await events()).map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => {
  const e = await get(params)
  return pageMeta(
    `/program/${e.slug}`,
    e.title,
    `${formatDate(e.start)}, ora ${e.time}, ${e.place}. ${e.intro}`,
  )
}

export default async function EventPage({ params }: Props) {
  const e = await get(params)
  return (
    <>
      <PageHead lead={e.intro} title={e.title} />
      <div className="wrap band with-side">
        <div className="prose">
          <Ended start={e.start} time={e.time} />
          <dl className="facts">
            <dt>Când</dt>
            <dd>
              {DAYS[weekday(e.start)]}, {formatDate(e.start)}, ora{'\u00a0'}
              {e.time}
            </dd>
            <dt>Unde</dt>
            <dd>{e.place}</dd>
            <dt>Cine</dt>
            <dd>{e.by.join(' și ')}</dd>
            {e.entry && (
              <>
                <dt>Intrare</dt>
                <dd>{e.entry}</dd>
              </>
            )}
          </dl>
          <h2>Artiști</h2>
          <ul className="cast">
            {e.cast.map(([name, role]) => (
              <li key={name}>
                {name}
                {role && <span>{role}</span>}
              </li>
            ))}
          </ul>
          {e.works.length > 0 && (
            <>
              <h2>În program</h2>
              <ul className="rows">
                {e.works.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </>
          )}
          <p className="actions">
            {e.tickets && (
              <UntilOver start={e.start} time={e.time}>
                <Ext className="btn" href={e.tickets}>
                  Bilete pe bilete.ro
                </Ext>
              </UntilOver>
            )}
            <Ext className="btn btn-line" href={e.source}>
              {e.source.endsWith('.pdf') ? 'Agenda culturală (PDF)' : 'Anunțul oficial'}
            </Ext>
          </p>
          <p className="more">
            <a href="/program">Tot programul</a>
          </p>
        </div>
        <aside>
          {e.poster ? (
            <Pic className="poster" eager photo={e.poster} />
          ) : (
            <Arc className="big-arc" />
          )}
        </aside>
      </div>
    </>
  )
}
