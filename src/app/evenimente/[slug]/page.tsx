import { ByDate, Ended } from '@/site/components/Ended'
import { Ext, PageHead, Pic, Todo } from '@/site/components/ui'
import { events } from '@/site/content'
import { DAYS, formatRange, weekday } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
const own = async () => (await events()).filter((e) => !e.href)
const get = async (params: Props['params']) => {
  const { slug } = await params
  return (await own()).find((e) => e.slug === slug)!
}
export const dynamicParams = false
export const generateStaticParams = async () => (await own()).map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => {
  const e = await get(params)
  const when = formatRange(e.start, e.end)
  return pageMeta(`/evenimente/${e.slug}`, `${e.title}, ${when}`, `${when}, ${e.place}. ${e.intro}`)
}

export default async function EventPage({ params }: Props) {
  const e = await get(params)
  const single = e.start === e.end
  return (
    <>
      <PageHead lead={e.intro} title={e.title} />
      <div className={`wrap band ${e.poster ? 'with-side' : ''}`}>
        <div className="prose">
          <Ended end={e.end} time={e.time} />
          <dl className="facts">
            <dt>Când</dt>
            <dd>
              {single && <>{DAYS[weekday(e.start)]}, </>}
              {formatRange(e.start, e.end)}
              {single && e.time && <>, ora{' '}{e.time}</>}
            </dd>
            <dt>Unde</dt>
            <dd>{e.place}</dd>
            {e.entry && (
              <>
                <dt>Intrare</dt>
                <dd>{e.entry}</dd>
              </>
            )}
            {e.people?.map(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={v}>{v}</dd>])}
            {e.tickets && (
              <>
                <dt>Bilete</dt>
                <dd>
                  <ByDate {...e.tickets} end={e.end} time={e.time} />
                </dd>
              </>
            )}
          </dl>
          {e.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {e.todo && (
            <p>
              <Todo>{e.todo}</Todo>
            </p>
          )}
          <p>
            <Ext href={e.source}>{e.sourceLabel ?? 'Anunțul oficial'}</Ext>
          </p>
          <p className="more">
            <a href="/evenimente">Toate evenimentele</a>
          </p>
        </div>
        {e.poster && (
          <aside>
            <Pic className="shot" eager photo={e.poster} />
          </aside>
        )}
      </div>
    </>
  )
}
