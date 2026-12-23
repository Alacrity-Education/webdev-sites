import { Ended } from '@/site/components/Ended'
import { Ext, PageHead, Pic, Todo } from '@/site/components/ui'
import { events } from '@/site/content'
import { DAYS, formatRange, weekday } from '@/site/lib/dates'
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
  const when = formatRange(e.start, e.end)
  return pageMeta(`/agenda-culturala/${e.slug}`, `${e.title}, ${when}`, `${when}, ${e.place}. ${e.intro}`)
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
              {single && e.time && <>, ora{'\u00a0'}{e.time}</>}
            </dd>
            <dt>Unde</dt>
            <dd>{e.place}</dd>
            {e.entry && (
              <>
                <dt>Intrare</dt>
                <dd>{e.entry}</dd>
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
            <Ext href={e.source}>{e.sourceLabel ?? 'Anunțul, pe site-ul oficial'}</Ext>
          </p>
          <p className="more">
            <a href="/agenda-culturala">Toate evenimentele</a>
          </p>
        </div>
        {e.poster && (
          <aside>
            <Pic className="shot" eager photo={e.poster} sizes="(min-width: 900px) 420px, 92vw" />
          </aside>
        )}
      </div>
    </>
  )
}
